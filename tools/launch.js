#!/usr/bin/env node
/* One-click local launcher for LingoLab: starts a static server + LAN sync hub and opens the browser. */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const dgram = require('dgram');
const os = require('os');
const { exec } = require('child_process');
const merge = require('../js/merge.js');

const ROOT = path.join(__dirname, '..');
const START_PORT = Number(process.env.LINGOLAB_PORT) || 8123;
const SYNC_PORT = 8139;
const SYNC_FILE = path.join(__dirname, '.sync-state.json');
const SYNC_BAK = path.join(__dirname, '.sync-state.backup.json');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg', '.woff2': 'font/woff2'
};

/* ── shared sync state (laptop is the hub) ── */
const SYNC = { rev: 0, state: null };
const lastSyncLog = new Map();
try {
  let saved = null;
  try { saved = JSON.parse(fs.readFileSync(SYNC_FILE, 'utf8')); } catch (e) { /* try backup below */ }
  if (!saved) {
    try { saved = JSON.parse(fs.readFileSync(SYNC_BAK, 'utf8')); } catch (e) { /* first run */ }
  }
  if (saved && saved.state) { SYNC.rev = saved.rev || 0; SYNC.state = saved.state; }
} catch (e) { /* first run */ }

function logSyncClient(ip, device) {
  const now = Date.now();
  if (now - (lastSyncLog.get(ip) || 0) < 30000) return;
  lastSyncLog.set(ip, now);
  const xp = (SYNC.state && typeof SYNC.state.xp === 'number') ? SYNC.state.xp : 0;
  console.log('Sync client: ' + ip + ' · rev ' + SYNC.rev + ' · xp ' + xp + (device ? ' · ' + String(device).slice(0, 24) : ''));
}

function syncHasProgress(state) {
  if (!state) return false;
  if (typeof state.xp === 'number' && state.xp > 0) return true;
  return !!(state.lessons && Object.keys(state.lessons).length);
}

function persistSync() {
  try {
    let prev = null;
    try { prev = JSON.parse(fs.readFileSync(SYNC_FILE, 'utf8')); } catch (e) { /* first write */ }
    const prevState = prev && prev.state;
    const nextHasProgress = syncHasProgress(SYNC.state);
    // Never let a repeated reset push overwrite the last useful backup.
    if (!nextHasProgress && syncHasProgress(prevState)) {
      try { fs.copyFileSync(SYNC_FILE, SYNC_BAK); } catch (e) { /* ignore */ }
      try { fs.copyFileSync(SYNC_FILE, SYNC_FILE + '.before-reset.json'); } catch (e) { /* ignore */ }
    }
    const tmp = SYNC_FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify({ rev: SYNC.rev, state: SYNC.state }));
    try { fs.renameSync(tmp, SYNC_FILE); }
    catch (e) { fs.copyFileSync(tmp, SYNC_FILE); try { fs.unlinkSync(tmp); } catch (e2) { /* ignore */ } }
    // A restored/progressed hub state becomes the new last-good snapshot.
    if (nextHasProgress) {
      try { fs.copyFileSync(SYNC_FILE, SYNC_BAK); } catch (e) { /* ignore */ }
    }
  } catch (e) { /* ignore */ }
}

function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Private-Network', 'true');
  res.setHeader('Access-Control-Max-Age', '86400');
  res.setHeader('Cache-Control', 'no-store');
}

function remoteIp(req) {
  const raw = (req && req.socket && req.socket.remoteAddress) || '';
  return String(raw).replace(/^::ffff:/, '');
}

function sendJson(res, code, obj) {
  cors(res);
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
}

function readBody(req, max, cb) {
  let size = 0, chunks = [];
  req.on('data', (c) => {
    size += c.length;
    if (size > max) { cb(new Error('body too large')); req.destroy(); return; }
    chunks.push(c);
  });
  req.on('end', () => cb(null, Buffer.concat(chunks).toString('utf8')));
  req.on('error', cb);
}

function handleSync(req, res, pathname) {
  if (pathname.indexOf('/api/sync/') !== 0) return false;
  cors(res);
  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return true; }

  if (pathname === '/api/sync/ping' && req.method === 'GET') {
    sendJson(res, 200, {
      ok: true, app: 'lingolab-sync', rev: SYNC.rev, port: currentPort, host: os.hostname(),
      lan: lanAddresses(), client: remoteIp(req)
    });
    return true;
  }

  if (pathname === '/api/sync/state' && req.method === 'GET') {
    sendJson(res, 200, { ok: true, rev: SYNC.rev, state: SYNC.state, updatedAt: new Date().toISOString() });
    return true;
  }

  if (pathname === '/api/sync/push' && req.method === 'POST') {
    readBody(req, 8 * 1024 * 1024, (err, raw) => {
      if (err) { sendJson(res, 413, { ok: false, error: 'body too large' }); return; }
      let body;
      try { body = JSON.parse(raw); } catch (e) { sendJson(res, 400, { ok: false, error: 'bad json' }); return; }
      if (!body || typeof body.state !== 'object' || body.state === null) {
        sendJson(res, 400, { ok: false, error: 'state required' });
        return;
      }
      const merged = SYNC.state ? merge(SYNC.state, body.state) : body.state;
      const changed = !SYNC.state || JSON.stringify(merged) !== JSON.stringify(SYNC.state);
      if (changed) {
        SYNC.state = merged;
        SYNC.rev += 1;
        persistSync();
      }
      const ip = remoteIp(req);
      logSyncClient(ip, body.device);
      sendJson(res, 200, { ok: true, rev: SYNC.rev, state: SYNC.state, device: body.device || '', client: ip, lan: lanAddresses() });
    });
    return true;
  }

  sendJson(res, 404, { ok: false, error: 'unknown sync endpoint' });
  return true;
}

/* ── static app ── */
function handler(req, res) {
  let url;
  try { url = new URL(req.url || '/', 'http://127.0.0.1'); }
  catch (e) { res.writeHead(400); return res.end('bad request'); }
  if (handleSync(req, res, url.pathname)) return;

  let rel = decodeURIComponent(url.pathname);
  if (rel === '/') rel = '/index.html';
  const file = path.resolve(ROOT, '.' + rel);
  const inside = path.relative(ROOT, file);
  if (inside.startsWith('..') || path.isAbsolute(inside)) { res.writeHead(403); return res.end('forbidden'); }
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('not found'); }
    res.writeHead(200, {
      'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store'
    });
    res.end(buf);
  });
}

function isOurApp(port) {
  return new Promise((resolve) => {
    const req = http.get({ host: '127.0.0.1', port, path: '/index.html', timeout: 900 }, (r) => {
      let body = '';
      r.setEncoding('utf8');
      r.on('data', (d) => { body += d; });
      r.on('end', () => resolve(r.statusCode === 200 && /لینگولب/.test(body)));
    });
    req.on('error', () => resolve(false));
    req.on('timeout', () => { req.destroy(); resolve(false); });
  });
}

function hasSyncHub(port) {
  return new Promise((resolve) => {
    const req = http.get({ host: '127.0.0.1', port, path: '/api/sync/ping', timeout: 900 }, (r) => {
      let body = '';
      r.setEncoding('utf8');
      r.on('data', (d) => { body += d; });
      r.on('end', () => {
        try { resolve(r.statusCode === 200 && JSON.parse(body).app === 'lingolab-sync'); }
        catch (e) { resolve(false); }
      });
    });
    req.on('error', () => resolve(false));
    req.on('timeout', () => { req.destroy(); resolve(false); });
  });
}

function openBrowser(url) {
  if (process.env.LINGOLAB_NO_OPEN) { console.log('Browser open skipped (LINGOLAB_NO_OPEN).'); return; }
  const cmd = process.platform === 'win32' ? 'start "" "' + url + '"' : 'open "' + url + '"';
  exec(cmd, { shell: process.platform === 'win32' ? 'cmd.exe' : '/bin/sh' }, () => {});
}

function lanAddresses() {
  const out = [];
  const nets = os.networkInterfaces();
  Object.keys(nets).forEach((name) => {
    (nets[name] || []).forEach((n) => {
      if (n.family !== 'IPv4' || n.internal) return;
      // Hide link-local and the FlClash/VPN benchmark adapter from the app's LAN card.
      if (/^169\.254\./.test(n.address) || /^198\.18\./.test(n.address)) return;
      out.push(n.address);
    });
  });
  const rank = (ip) => {
    if (/^192\.168\./.test(ip)) return 0;
    if (/^10\./.test(ip)) return 1;
    if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(ip)) return 2;
    if (/^169\.254\./.test(ip)) return 9;
    return 5;
  };
  return out.sort((a, b) => rank(a) - rank(b));
}

function ipToInt(ip) {
  const parts = ip.split('.');
  return ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0;
}
function intToIp(n) {
  return [ (n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255 ].join('.');
}
function lanRoutes() {
  const out = [];
  const seen = new Set();
  const ifaces = os.networkInterfaces();
  for (const ifName of Object.keys(ifaces)) {
    const addrs = ifaces[ifName];
    if (!Array.isArray(addrs)) continue;
    for (const a of addrs) {
      if (a.family !== 'IPv4' || a.internal) continue;
      const address = a.address;
      // Link-local and VPN/benchmark adapters must not steal discovery from the real Wi-Fi.
      if (/^169\.254\./.test(address) || /^198\.18\./.test(address)) continue;
      const mask = ipToInt(a.netmask || '255.255.255.255');
      const broadcast = intToIp((ipToInt(address) | (~mask)) >>> 0);
      if (!broadcast || broadcast === address || seen.has(address)) continue;
      seen.add(address);
      out.push({ address: address, broadcast: broadcast });
    }
  }
  return out;
}

let currentPort = 0;
let broadcastSockets = [];
let broadcastKey = '';

function sendDiscovery(entry) {
  entry.targets.forEach(function (target) {
    try {
      // A callback prevents one unreachable target from closing the socket.
      entry.socket.send(entry.msg, SYNC_PORT, target, function () { /* firewall may block */ });
    } catch (e) { /* ignore one target */ }
  });
}

function startBroadcast(port) {
  const msg = Buffer.from('LINGOLAB_SYNC ' + JSON.stringify({ port: port }), 'utf8');
  function refresh() {
    const routes = lanRoutes();
    const key = JSON.stringify(routes);
    if (key === broadcastKey) return;
    broadcastKey = key;
    broadcastSockets.forEach(function (entry) { try { entry.socket.close(); } catch (e) { /* ignore */ } });
    broadcastSockets = [];
    routes.forEach(function (route) {
      const socket = dgram.createSocket('udp4');
      socket.on('error', function () { /* keep trying other interfaces */ });
      // Bind to the real adapter so Windows does not route the broadcast through a VPN adapter.
      socket.bind(0, route.address, function () {
        if (key !== broadcastKey) { try { socket.close(); } catch (e) { /* ignore */ } return; }
        try { socket.setBroadcast(true); } catch (e) { /* ignore */ }
        const entry = { socket: socket, msg: msg, targets: [route.broadcast, '255.255.255.255'] };
        broadcastSockets.push(entry);
        sendDiscovery(entry);
      });
    });
  }
  refresh();
  setInterval(refresh, 5000);
  setInterval(function () { broadcastSockets.forEach(sendDiscovery); }, 3000);
}

function startServer(port) {
  return new Promise((resolve, reject) => {
    const server = http.createServer(handler);
    server.once('error', reject);
    server.listen(port, '0.0.0.0', () => resolve(server));
  });
}

(async () => {
  for (let port = START_PORT; port < START_PORT + 20; port++) {
    if (await isOurApp(port)) {
      if (await hasSyncHub(port)) {
        console.log('LingoLab is already running: http://127.0.0.1:' + port + '/');
        openBrowser('http://127.0.0.1:' + port + '/');
        return;
      }
      // An older static-only server: start the new launcher on the next port so sync is available.
      console.log('Old LingoLab server on ' + port + ' has no sync hub; starting a new one.');
      continue;
    }
    let server;
    try {
      server = await startServer(port);
    } catch (e) {
      if (e.code === 'EADDRINUSE') continue;
      throw e;
    }
    currentPort = port;
    console.log('LingoLab: http://127.0.0.1:' + port + '/');
    lanAddresses().forEach((ip) => console.log('LAN: http://' + ip + ':' + port + '/'));
    lanAddresses().forEach((ip) => console.log('LAN IP: ' + ip + ':' + port));
    console.log('LAN sync: ready · rev ' + SYNC.rev + ' · UDP ' + SYNC_PORT);
    console.log('On the phone: open LingoLab; it finds this laptop automatically on the same Wi-Fi.');
    startBroadcast(port);
    console.log('Close this window (or press Ctrl+C) to stop the server.');
    openBrowser('http://127.0.0.1:' + port + '/');
    return;
  }
  console.error('No free port near ' + START_PORT + '.');
  process.exit(1);
})();
