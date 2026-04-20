# CLAUDE — BREWLY-COFFEE Project Rules

## Active Skill

This project uses the **dan-next-UI** skill.
Read `.cursor/skills/dan-next-UI/SKILL.md` before writing any UI code.

---

## Project Context

- Framework: Next.js 15+ App Router
- Styling: Tailwind CSS + CSS custom properties
- Component base: shadcn/ui
- Animation: Framer Motion (primary), GSAP, Lenis, AutoAnimate
- State: Zustand + TanStack Query
- Forms: React Hook Form + Zod

---

## Non-negotiable Rules

### Code Style

- TypeScript strict always — no `any`, no `@ts-ignore`
- Max 200 lines per component — split if exceeded
- No `console.log` in production code
- Immutable arrays only — `.toSorted()` not `.sort()`

### Next.js App Router

- Server Components by default — add `'use client'` only when needed
- Push `'use client'` to leaf components, never on layouts/pages
- Always create `loading.tsx` and `error.tsx` alongside every `page.tsx`
- Parallel fetch: `Promise.all([fetchA(), fetchB()])` — never sequential await

### UI & Design

- Never hardcode hex colors — use CSS tokens (`--accent`, `--tx-2`, etc.)
- Never use Inter/Roboto/Arial as display font
- Never import `* as Icons from 'lucide-react'` — import directly
- Animate only `transform` + `opacity` — never `width`/`height`/`margin`
- Always handle 4 states: loading · empty · error · success

### Animation

- Always check `prefers-reduced-motion` before applying animations
- Wrap SVG animations in a `<div>` — animate the wrapper, not the SVG

### Accessibility

- Every icon button needs `aria-label`
- Decorative icons need `aria-hidden`
- All interactive elements must be keyboard accessible
- Color contrast minimum 4.5:1 for text

### Security

- No hardcoded API keys or secrets — use environment variables
- Validate all inputs with Zod at system boundaries
- Server Actions must authenticate before mutating data

---

## Folder Structure

```
app/           → Pages, layouts, loading, error (App Router)
components/
  ui/          → shadcn/ui primitives (Button, Input, Dialog...)
  features/    → Feature-specific components colocated with logic
  layouts/     → PageTransition, AnimatedLayout...
hooks/         → Custom hooks only
lib/           → utils.ts, fonts.ts, animations.ts, constants.ts
styles/        → animations.css (complex @keyframes)
```

---

## Checklist Before Every Commit

- [ ] No `console.log` left in code
- [ ] No hardcoded hex colors
- [ ] No `any` types
- [ ] Loading / Empty / Error states handled
- [ ] `prefers-reduced-motion` respected
- [ ] Keyboard navigation works
- [ ] No barrel icon imports
