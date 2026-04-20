#!/usr/bin/env node
const { readStdin } = require('./adapter');
readStdin().then(raw => {
  try {
    const input = JSON.parse(raw);
    console.error(`[dan] Agent completed: ${input.agent_name || input.agent || 'unknown'}`);
  } catch {}
  process.stdout.write(raw);
}).catch(() => process.exit(0));
