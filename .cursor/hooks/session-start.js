#!/usr/bin/env node
// session-start.js — detect Next.js environment and load context
const { readStdin, hookEnabled } = require('./adapter');
const { execSync } = require('child_process');
const fs = require('fs');

readStdin().then(raw => {
  if (hookEnabled('session:start', ['minimal', 'standard', 'strict'])) {
    try {
      // Detect Next.js version
      if (fs.existsSync('package.json')) {
        const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
        const nextVersion = pkg.dependencies?.next || pkg.devDependencies?.next || 'unknown';
        console.error(`[dan] Next.js project detected. Version: ${nextVersion}`);
      }
      // Warn if node_modules missing
      if (!fs.existsSync('node_modules')) {
        console.error('[dan] WARNING: node_modules not found — run pnpm install');
      }
    } catch { /* noop */ }
  }
  process.stdout.write(raw);
}).catch(() => process.exit(0));
