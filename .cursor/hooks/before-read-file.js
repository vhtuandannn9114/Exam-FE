#!/usr/bin/env node
const { readStdin } = require('./adapter');
readStdin().then(raw => {
  try {
    const input = JSON.parse(raw);
    const file  = input.path || input.file || '';
    if (/\.(env|key|pem)$|\.env\.|credentials|secret/i.test(file)) {
      console.error('[dan] WARNING: Reading sensitive file: ' + file);
      console.error('[dan] Ensure this data is not exposed in outputs or logs.');
    }
  } catch {}
  process.stdout.write(raw);
}).catch(() => process.exit(0));
