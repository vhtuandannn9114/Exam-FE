#!/usr/bin/env node
/**
 * afterFileEdit — runs after every file save.
 * 1. Prettier auto-format (TS/TSX/CSS)
 * 2. TypeScript check (TSX/TS only)
 * 3. console.log warning
 * 4. UI design-quality reminder (TSX only)
 */

const { readStdin, normalize, hookEnabled } = require('./adapter');
const { execSync } = require('child_process');
const fs = require('fs');

readStdin().then(raw => {
  try {
    const input   = JSON.parse(raw);
    const norm    = normalize(input, { tool_input: { file_path: input.path || input.file || '' } });
    const file    = norm.tool_input.file_path;

    if (!file) { process.stdout.write(raw); return; }

    // 1. Prettier format
    if (hookEnabled('post:edit:format', ['standard', 'strict'])) {
      if (/\.(ts|tsx|js|jsx|css|module\.css)$/.test(file)) {
        try {
          execSync(`npx prettier --write "${file}" --log-level warn`, { stdio: 'pipe' });
        } catch { /* prettier not installed — skip silently */ }
      }
    }

    // 2. TypeScript check
    if (hookEnabled('post:edit:tsc', ['standard', 'strict'])) {
      if (/\.(ts|tsx)$/.test(file)) {
        try {
          execSync('npx tsc --noEmit --pretty false 2>&1 | head -20', { stdio: 'pipe', shell: true });
        } catch (e) {
          const out = e.stdout?.toString() || '';
          if (out.includes('error TS')) {
            console.error('[dan] TypeScript errors found:');
            console.error(out.split('\n').slice(0, 10).join('\n'));
          }
        }
      }
    }

    // 3. console.log warning
    if (hookEnabled('post:edit:console-warn', ['standard', 'strict'])) {
      if (/\.(ts|tsx|js|jsx)$/.test(file) && fs.existsSync(file)) {
        const content = fs.readFileSync(file, 'utf8');
        if (/console\.log\(/.test(content)) {
          console.error(`[dan] WARNING: console.log found in ${file} — remove before committing.`);
        }
      }
    }

    // 4. UI design-quality reminder (TSX only)
    if (hookEnabled('post:edit:design-quality', ['standard', 'strict'])) {
      if (/\.tsx$/.test(file) && fs.existsSync(file)) {
        const content = fs.readFileSync(file, 'utf8');
        const issues = [];

        if (/#7c3aed|#6d28d9|#8b5cf6|indigo-[56789]00|purple-[56789]00/.test(content))
          issues.push('Purple/indigo color detected — avoid AI aesthetic, use project palette.');

        if (/from ['"]lucide-react['"]/.test(content) && /import \*/.test(content))
          issues.push('Barrel icon import detected — import icons directly: import { Check } from \'lucide-react\'');

        if (/font-sans|font-inter|fontFamily.*Inter/.test(content))
          issues.push('Generic font detected — use a distinctive display font from lib/fonts.ts');

        if (/animate-(width|height|margin|padding|top|left|right|bottom)/.test(content))
          issues.push('Animating layout property detected — use transform/opacity only for GPU compositing.');

        if (issues.length) {
          console.error(`[dan] Design quality issues in ${file}:`);
          issues.forEach(i => console.error(`  • ${i}`));
        }
      }
    }

  } catch { /* noop */ }

  process.stdout.write(raw);
}).catch(() => process.exit(0));
