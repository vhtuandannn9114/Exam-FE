---
description: "Next.js/TypeScript hooks: auto-format, tsc check, console.log audit, design quality reminder"
globs: ["**/*.ts", "**/*.tsx", "**/*.js", "**/*.jsx", "**/*.css", "**/*.module.css"]
alwaysApply: false
---
# Next.js / TypeScript Hooks

> Extends common hooks rules with Next.js and TypeScript specific content.

## afterFileEdit Hooks

The following run automatically after every file edit:

- **Prettier**: Auto-format `.ts`/`.tsx`/`.css` files on save
- **TypeScript check**: Run `tsc --noEmit` after editing `.ts`/`.tsx` files
- **console.log warning**: Warn when `console.log` is found in edited files
- **Design quality check**: Remind about AI-aesthetic anti-patterns in `.tsx` edits (purple gradients, Inter font, barrel icon imports)

## afterShellExecution Hooks

- **Build complete**: Log when `next build` / `pnpm build` finishes
- **Dev server**: Block running `pnpm dev` / `npm run dev` outside tmux — must run in tmux for log access

## Stop Hooks

- **console.log audit**: Scan all modified `.ts`/`.tsx` files for leftover `console.log` before session ends
- **TypeScript audit**: Final `tsc --noEmit` across modified files

## Hook Profiles

Control via `ECC_HOOK_PROFILE` env var:
- `minimal` — session tracking only
- `standard` — format + type check + console.log warn (default)
- `strict` — all of the above + tmux reminder + git push review

Disable specific hooks via `ECC_DISABLED_HOOKS=hook-id-1,hook-id-2`.
