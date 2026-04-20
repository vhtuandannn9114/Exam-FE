#!/usr/bin/env node
const { readStdin } = require('./adapter');
const { execSync } = require('child_process');
readStdin().then(raw => {
  try {
    const input = JSON.parse(raw);
    const file  = input.path || input.file || '';
    if (/\.(ts|tsx|js|jsx|css)$/.test(file)) {
      try { execSync(`npx prettier --write "${file}" --log-level silent`, { stdio: 'pipe' }); } catch {}
    }
  } catch {}
  process.stdout.write(raw);
}).catch(() => process.exit(0));
