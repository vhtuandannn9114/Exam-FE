#!/usr/bin/env node
const { readStdin } = require('./adapter');
readStdin().then(raw => {
  try {
    const input  = JSON.parse(raw);
    const server = input.server || input.mcp_server || 'unknown';
    const tool   = input.tool   || input.mcp_tool   || 'unknown';
    const status = input.error  ? 'FAILED' : 'OK';
    console.error(`[dan] MCP result: ${server}/${tool} — ${status}`);
  } catch {}
  process.stdout.write(raw);
}).catch(() => process.exit(0));
