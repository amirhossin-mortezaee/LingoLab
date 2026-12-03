#!/usr/bin/env node
/* Compatibility entry point: older shortcuts/commands used `node tools/serve.js [port]`.
   It now starts the full launcher (static server + LAN sync hub) so sync never silently disappears. */
'use strict';
process.env.LINGOLAB_PORT = String(process.argv[2] || process.env.LINGOLAB_PORT || '8123');
require('./launch.js');
