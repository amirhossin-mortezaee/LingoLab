package ir.lingolab.app;

import android.content.Context;
import android.content.res.AssetManager;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.net.URLDecoder;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/**
 * Serves assets/www over http://127.0.0.1:8137 so the WebView gets a normal web
 * origin (media playback + localStorage behave like the browser version).
 */
final class AssetServer implements Runnable {
    private static final int PREFERRED_PORT = 8137;
    private final AssetManager assets;
    private final ServerSocket socket;

    AssetServer(Context context) throws IOException {
        assets = context.getAssets();
        ServerSocket s = new ServerSocket();
        s.setReuseAddress(true);
        try {
            s.bind(new InetSocketAddress(InetAddress.getByName("127.0.0.1"), PREFERRED_PORT), 8);
        } catch (IOException busy) {
            s.bind(new InetSocketAddress(InetAddress.getByName("127.0.0.1"), 0), 8);
        }
        socket = s;
    }

    String url() {
        return "http://127.0.0.1:" + socket.getLocalPort() + "/index.html";
    }

    void start() {
        Thread t = new Thread(this, "lingolab-assets");
        t.setDaemon(true);
        t.start();
    }

    void close() {
        try { socket.close(); } catch (IOException ignored) { }
    }

    @Override
    public void run() {
        while (!socket.isClosed()) {
            Socket client = null;
            try {
                client = socket.accept();
                handle(client);
            } catch (IOException ignored) {
                // server closed or client went away
            } finally {
                if (client != null) {
                    try { client.close(); } catch (IOException ignored) { }
                }
            }
        }
    }

    private void handle(Socket client) {
        try {
            client.setSoTimeout(15000);
            InputStream in = new BufferedInputStream(client.getInputStream());
            String requestLine = readLine(in);
            if (requestLine == null || requestLine.isEmpty()) return;
            String[] parts = requestLine.split(" ");
            if (parts.length < 2) return;
            String method = parts[0];
            String target = parts[1];

            Map<String, String> headers = new HashMap<String, String>();
            String line;
            while ((line = readLine(in)) != null && !line.isEmpty()) {
                int colon = line.indexOf(':');
                if (colon > 0) {
                    headers.put(line.substring(0, colon).trim().toLowerCase(Locale.US),
                            line.substring(colon + 1).trim());
                }
            }

            if (!"GET".equals(method) && !"HEAD".equals(method)) {
                sendText(client, 405, "method not allowed");
                return;
            }

            String path = target;
            int cut = path.indexOf('?');
            if (cut >= 0) path = path.substring(0, cut);
            cut = path.indexOf('#');
            if (cut >= 0) path = path.substring(0, cut);
            try { path = URLDecoder.decode(path, "UTF-8"); } catch (Exception ignored) { }
            if (path.isEmpty() || path.equals("/")) path = "/index.html";
            if (path.contains("..")) {
                sendText(client, 403, "forbidden");
                return;
            }

            byte[] data;
            try {
                data = readAsset("www" + path);
            } catch (IOException missing) {
                sendText(client, 404, "not found");
                return;
            }

            String range = headers.get("range");
            int start = 0;
            int end = data.length - 1;
            boolean partial = false;
            if (range != null && range.startsWith("bytes=") && data.length > 0) {
                String spec = range.substring(6).trim();
                int dash = spec.indexOf('-');
                try {
                    if (dash > 0) {
                        start = Integer.parseInt(spec.substring(0, dash).trim());
                        if (dash < spec.length() - 1) {
                            end = Integer.parseInt(spec.substring(dash + 1).trim());
                        }
                    } else if (dash == 0 && spec.length() > 1) {
                        int suffix = Integer.parseInt(spec.substring(1).trim());
                        start = Math.max(0, data.length - suffix);
                    }
                    if (start >= 0 && start < data.length) {
                        if (end >= data.length) end = data.length - 1;
                        partial = end >= start;
                    }
                } catch (NumberFormatException ignored) {
                    start = 0; end = data.length - 1; partial = false;
                }
            }
            if (!partial) { start = 0; end = data.length - 1; }

            int length = end - start + 1;
            StringBuilder head = new StringBuilder();
            head.append(partial ? "HTTP/1.1 206 Partial Content" : "HTTP/1.1 200 OK").append("\r\n");
            head.append("Content-Type: ").append(mime(path)).append("\r\n");
            head.append("Content-Length: ").append(length).append("\r\n");
            head.append("Accept-Ranges: bytes\r\n");
            if (partial) {
                head.append("Content-Range: bytes ").append(start).append('-').append(end)
                        .append('/').append(data.length).append("\r\n");
            }
            head.append("Cache-Control: no-store\r\n");
            head.append("Connection: close\r\n\r\n");

            OutputStream out = client.getOutputStream();
            out.write(head.toString().getBytes("UTF-8"));
            if ("GET".equals(method) && length > 0) out.write(data, start, length);
            out.flush();
        } catch (IOException ignored) {
            // client disconnected
        }
    }

    private byte[] readAsset(String name) throws IOException {
        InputStream in = assets.open(name);
        try {
            ByteArrayOutputStream out = new ByteArrayOutputStream(Math.max(1024, in.available()));
            byte[] buf = new byte[16384];
            int n;
            while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
            return out.toByteArray();
        } finally {
            try { in.close(); } catch (IOException ignored) { }
        }
    }

    private static String readLine(InputStream in) throws IOException {
        ByteArrayOutputStream buf = new ByteArrayOutputStream();
        int c;
        while ((c = in.read()) != -1) {
            if (c == '\n') break;
            if (c != '\r') buf.write(c);
            if (buf.size() > 8192) break;
        }
        if (c == -1 && buf.size() == 0) return null;
        return buf.toString("UTF-8");
    }

    private static void sendText(Socket client, int code, String text) throws IOException {
        byte[] body = text.getBytes("UTF-8");
        String reason = code == 404 ? "Not Found" : (code == 403 ? "Forbidden" : "Error");
        String head = "HTTP/1.1 " + code + " " + reason + "\r\n"
                + "Content-Type: text/plain; charset=utf-8\r\n"
                + "Content-Length: " + body.length + "\r\n"
                + "Connection: close\r\n\r\n";
        OutputStream out = client.getOutputStream();
        out.write(head.getBytes("UTF-8"));
        out.write(body);
        out.flush();
    }

    private static String mime(String path) {
        String p = path.toLowerCase(Locale.US);
        if (p.endsWith(".html")) return "text/html; charset=utf-8";
        if (p.endsWith(".js")) return "text/javascript; charset=utf-8";
        if (p.endsWith(".css")) return "text/css; charset=utf-8";
        if (p.endsWith(".json") || p.endsWith(".webmanifest")) return "application/json; charset=utf-8";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".ico")) return "image/x-icon";
        if (p.endsWith(".mp3")) return "audio/mpeg";
        if (p.endsWith(".woff2")) return "font/woff2";
        if (p.endsWith(".woff")) return "font/woff";
        if (p.endsWith(".ttf")) return "font/ttf";
        return "application/octet-stream";
    }
}
