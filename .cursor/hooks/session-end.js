#!/usr/bin/env node
const { readStdin, hookEnabled } = require('./adapter');
readStdin().then(raw => {
  if (hookEnabled('session:end:marker', ['minimal', 'standard', 'strict'])) {
    console.error('[dan] Session ended. Remember: commit with conventional commits format.');
  }
  process.stdout.write(raw);
}).catch(() => process.exit(0));
