#!/usr/bin/env node
const { readStdin } = require('./adapter');
readStdin().then(raw => {
  console.error('[dan] Context compacting — saving session state.');
  process.stdout.write(raw);
}).catch(() => process.exit(0));
