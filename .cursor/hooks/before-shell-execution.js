#!/usr/bin/env node
/**
 * beforeShellExecution
 * 1. Block `next dev` / `pnpm dev` outside tmux — must run in tmux for log access
 * 2. Remind to use tmux for long-running tasks (strict profile)
 * 3. Git push review reminder (strict profile)
 */

const { readStdin, hookEnabled } = require('./adapter');

readStdin().then(raw => {
  try {
    const input = JSON.parse(raw || '{}');
    const cmd   = String(input.command || input.args?.command || '');

    // Block dev server outside tmux
    if (hookEnabled('pre:bash:dev-server-block', ['standard', 'strict']) && process.platform !== 'win32') {
      const devPattern   = /\b(next\s+dev|npm\s+run\s+dev|pnpm(?:\s+run)?\s+dev|yarn\s+dev|bun\s+run\s+dev)\b/;
      const tmuxLauncher = /^\s*tmux\s+(new|new-session|new-window|split-window)\b/;

      if (devPattern.test(cmd) && !tmuxLauncher.test(cmd) && !process.env.TMUX) {
        console.error('[dan] BLOCKED: Dev server must run inside tmux to preserve logs.');
        console.error('[dan] Use: tmux new-session -d -s dev "pnpm dev"');
        console.error('[dan] Then attach: tmux attach -t dev');
        process.exit(2);
      }
    }

    // Tmux reminder for heavy tasks (strict only)
    if (
      hookEnabled('pre:bash:tmux-reminder', ['strict']) &&
      process.platform !== 'win32' &&
      !process.env.TMUX &&
      /(pnpm (install|build|test)|npm (install|build|test)|playwright|vitest)/.test(cmd)
    ) {
      console.error('[dan] Consider running this inside tmux for session persistence.');
    }

    // Git push review (strict only)
    if (hookEnabled('pre:bash:git-push-reminder', ['strict']) && /\bgit\s+push\b/.test(cmd)) {
      console.error('[dan] Review changes before push: git diff origin/main...HEAD');
    }

  } catch { /* noop */ }

  process.stdout.write(raw);
}).catch(() => process.exit(0));
