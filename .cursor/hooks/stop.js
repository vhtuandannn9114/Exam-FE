#!/usr/bin/env node
/**
 * stop — runs when the session ends.
 * 1. console.log audit across all modified TS/TSX files
 * 2. Final TypeScript check
 * 3. Session end marker
 */

const { readStdin, hookEnabled } = require('./adapter');
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

function findModifiedTsFiles() {
  try {
    const out = execSync('git diff --name-only HEAD 2>/dev/null || true', {
      encoding: 'utf8', stdio: 'pipe',
    });
    return out.split('\n')
      .map(f => f.trim())
      .filter(f => /\.(ts|tsx)$/.test(f) && fs.existsSync(f));
  } catch {
    return [];
  }
}

readStdin().then(raw => {
  // console.log audit
  if (hookEnabled('stop:check-console-log', ['standard', 'strict'])) {
    const files = findModifiedTsFiles();
    const guilty = [];
    for (const file of files) {
      try {
        const content = fs.readFileSync(file, 'utf8');
        if (/console\.log\(/.test(content)) guilty.push(file);
      } catch { /* skip */ }
    }
    if (guilty.length) {
      console.error('[dan] console.log found in modified files — remove before committing:');
      guilty.forEach(f => console.error('  ' + f));
    }
  }

  // Final TypeScript check
  if (hookEnabled('stop:tsc-check', ['strict'])) {
    try {
      execSync('npx tsc --noEmit 2>&1 | tail -5', { stdio: 'pipe', shell: true });
    } catch (e) {
      const out = e.stdout?.toString() || '';
      if (out.includes('error TS')) {
        console.error('[dan] TypeScript errors remain in project:');
        console.error(out.split('\n').slice(0, 5).join('\n'));
      }
    }
  }

  console.error('[dan] Session ended.');
  process.stdout.write(raw);
}).catch(() => process.exit(0));
