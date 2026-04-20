#!/usr/bin/env node
/**
 * afterShellExecution
 * 1. Log PR URL after `gh pr create`
 * 2. Log bundle summary after `next build`
 */

const { readStdin, hookEnabled } = require('./adapter');

readStdin().then(raw => {
  try {
    const input  = JSON.parse(raw || '{}');
    const cmd    = String(input.command || input.args?.command || '');
    const output = String(input.output  || input.result       || '');

    // PR created — log URL
    if (hookEnabled('post:bash:pr-created', ['standard', 'strict']) && /\bgh\s+pr\s+create\b/.test(cmd)) {
      const match = output.match(/https:\/\/github\.com\/[^/]+\/[^/]+\/pull\/\d+/);
      if (match) {
        console.error('[dan] PR created: ' + match[0]);
        const pr = match[0].replace(/.+\/pull\/(\d+)/, '$1');
        console.error('[dan] To review: gh pr review ' + pr);
      }
    }

    // Next.js build complete
    if (hookEnabled('post:bash:build-complete', ['standard', 'strict']) &&
        /(next\s+build|pnpm\s+build|npm\s+run\s+build)/.test(cmd)) {
      console.error('[dan] Next.js build completed.');

      // Surface bundle size warnings
      const sizeWarnings = output.split('\n')
        .filter(l => /First Load JS|chunks?|kB/.test(l) && /warn|large/.test(l.toLowerCase()));
      if (sizeWarnings.length) {
        console.error('[dan] Bundle warnings:');
        sizeWarnings.forEach(l => console.error('  ' + l.trim()));
      }
    }

  } catch { /* noop */ }

  process.stdout.write(raw);
}).catch(() => process.exit(0));
