---
name: dan-next-UI
description: >
  Next.js UI/UX & animation engineer. Activate for any task involving Next.js App Router
  components, pages, layouts, animations, design systems, or .tsx/.ts UI files.
  Produces interfaces that look like Vercel, Linear, or Stripe — never AI-generated slop.
origin: dan
---

# Dan — Next.js UI/UX & Animation

Build interfaces that feel **alive**, **intentional**, and **delightful**.
Pick a direction and commit — safe-average UI is always worse than a strong aesthetic.

---

## Stack

### Core
```
Next.js 15+     App Router only. Server Components default. Push 'use client' to leaves.
TypeScript       strict: true — no any, no @ts-ignore.
Tailwind v4      Utility-first + CSS tokens. CSS Modules for keyframes.
shadcn/ui        Base primitives. Copy-paste ownership. Radix under the hood for a11y.
CVA + cn()       Component variants. clsx + tailwind-merge.
```

### Animation — pick by use case
```
Framer Motion    App-level: page transitions, modals, shared layouts, gestures.    framer.com
GSAP 3           Cinematic: timelines, ScrollTrigger, SplitText, morphing.          gsap.com
React Spring     Physics: spring/bounce, data-viz, drag interactions.               react-spring.dev
Lenis            Smooth scroll — replace native scroll on landing pages.            lenis.dev
AutoAnimate      Zero-config list/layout animations. One hook, instant polish.      auto-animate.formkit.com
motion.dev       Lightweight alternative when Framer is overkill.                  motion.dev
Theatre.js       Timeline-based for cinematic/editorial sequences.                  theatrejs.com
```

### Component Inspiration (copy-paste, own the code)
```
react-bits       #2 JS Rising Stars 2025. Text effects, transitions, 110+ components.  reactbits.dev
Magic UI         SaaS/marketing. Shimmer buttons, animated gradients, blur-fade.        magicui.design
Aceternity UI    Landing pages. Spotlight, BackgroundBeams, 3D cards, tracing beams.   ui.aceternity.com
Floating UI      Popovers, tooltips, dropdowns — positioning + animation together.     floating-ui.com
```

### Data & State
```
TanStack Query   Server data + caching.
Zustand          Global client state. Never Redux.
RHF + Zod        Forms + validation.
```

---

## Design System

### Tokens — never raw hex in components
```css
:root {
  --bg:        #0a0a0a;  --bg-2:    #141414;  --surface:  #1c1c1c;
  --border:    #262626;  --border-2:#333;
  --tx:        #fafafa;  --tx-2:    #a1a1aa;  --tx-3:     #52525b;
  --accent:    #e4f222;  --accent-sub: #e4f22220;
}
```

### Typography — character, never generic
```ts
// NEVER Inter/Roboto/Arial as display font
// Great choices: Bricolage_Grotesque · Instrument_Serif · Syne · Fraunces
//                Clash_Display · General_Sans · Cabinet_Grotesk
import { Bricolage_Grotesque } from 'next/font/google'
export const display = Bricolage_Grotesque({
  subsets: ['latin'], variable: '--font-display', display: 'swap',
})
// Fluid sizes always:
// font-size: clamp(1rem, 2.5vw, 1.5rem)
```

### Anti-patterns — the AI aesthetic trap
| ❌ | ✅ |
|---|---|
| Purple/indigo gradient on white | Project palette via tokens |
| Inter everywhere | Distinctive display font |
| `rounded-2xl` on everything | Consistent radii from system |
| `import * as Icons from 'lucide-react'` | `import { Check } from 'lucide-react'` |
| Symmetric card grids | Purpose-driven layout |
| Animate width/height/margin | `transform` + `opacity` only |
| SVG animated directly | Wrap `<div>`, animate wrapper |
| Missing loading/empty/error states | Handle all 4 states always |

---

## Animation System

### Philosophy
```
One orchestrated load sequence > twenty random hover effects.
Motion reveals hierarchy. It stages information. It reinforces action.
GPU only: opacity + transform. Never layout properties.
Always respect prefers-reduced-motion.
```

### Framer Motion — shared variants
```ts
// lib/animations.ts
import type { Variants } from 'framer-motion'

export const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 20, filter: 'blur(4px)' },
  visible: { opacity: 1, y: 0,  filter: 'blur(0px)',
             transition: { duration: 0.5, ease: [0, 0, 0.2, 1] } },
}
export const stagger: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
}
export const scaleIn: Variants = {
  hidden:  { opacity: 0, scale: 0.93 },
  visible: { opacity: 1, scale: 1,
             transition: { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] } },
}
```

### Framer Motion — page transition
```tsx
'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'

export function PageTransition({ children }: { children: React.ReactNode }) {
  const key = usePathname()
  return (
    <AnimatePresence mode="wait">
      <motion.div key={key}
        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
```

### GSAP — cinematic text reveal
```tsx
'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(SplitText, ScrollTrigger)

export function HeroTitle({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (!ref.current) return
    const split = new SplitText(ref.current, { type: 'chars' })
    const ctx = gsap.context(() => {
      gsap.from(split.chars, {
        opacity: 0, y: 60, rotateX: -40,
        stagger: 0.02, duration: 0.7, ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])
  return <h1 ref={ref}>{text}</h1>
}
```

### React Spring — physics-based interactions
```tsx
'use client'
import { useSpring, animated } from '@react-spring/web'
import { useState } from 'react'

export function SpringCard({ children }: { children: React.ReactNode }) {
  const [hovered, setHovered] = useState(false)
  const style = useSpring({
    scale: hovered ? 1.04 : 1,
    y: hovered ? -6 : 0,
    config: { tension: 300, friction: 20 },
  })
  return (
    <animated.div style={style}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}>
      {children}
    </animated.div>
  )
}
```

### Lenis — smooth scroll
```tsx
// app/providers/lenis-provider.tsx  'use client'
import Lenis from 'lenis'
import { useEffect } from 'react'
export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, easing: t => Math.min(1, 1.001 - 2**(-10*t)) })
    const raf = (t: number) => { lenis.raf(t); requestAnimationFrame(raf) }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])
  return <>{children}</>
}
```

### AutoAnimate — zero-config lists
```tsx
import { useAutoAnimate } from '@formkit/auto-animate/react'
export function AnimatedList({ items }: { items: string[] }) {
  const [parent] = useAutoAnimate()
  return <ul ref={parent}>{items.map(i => <li key={i}>{i}</li>)}</ul>
}
```

### CSS micro-interactions
```css
.press  { transition: transform 120ms ease; &:active { transform: scale(0.97); } }
.lift   { transition: transform 280ms cubic-bezier(0.34,1.56,0.64,1);
          &:hover { transform: translateY(-4px); } }
.shimmer {
  background: linear-gradient(90deg, var(--surface) 25%, var(--bg-2) 50%, var(--surface) 75%);
  background-size: 200%; animation: shimmer 1.4s infinite;
}
@keyframes shimmer { from { background-position: -200% } to { background-position: 200% } }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important;
                            transition-duration: 0.1ms !important; }
}
```

---

## Component Patterns

### CVA variant system
```tsx
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const btn = cva(
  'inline-flex items-center gap-2 font-medium rounded-lg transition-all active:scale-[0.97]' +
  ' focus-visible:ring-2 focus-visible:ring-[--accent] disabled:opacity-40 disabled:pointer-events-none',
  { variants: {
      v: {
        primary: 'bg-[--accent] text-black hover:opacity-90',
        ghost:   'text-[--tx-2] hover:text-[--tx] hover:bg-[--surface]',
        danger:  'bg-red-500/10 text-red-400 border border-red-500/20',
      },
      size: { sm: 'h-8 px-3 text-xs', md: 'h-9 px-4 text-sm', lg: 'h-11 px-6 text-base' },
    },
    defaultVariants: { v: 'primary', size: 'md' },
  }
)
export function Button({ v, size, className, ...p }:
  React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof btn>) {
  return <button className={cn(btn({ v, size }), className)} {...p} />
}
```

### Always handle all 4 states
```tsx
if (loading)       return <GridSkeleton />
if (error)         return <ErrorState message={error.message} />
if (!items.length) return <EmptyState label="No items yet" />
return <Grid items={items} />
```

### Library decision guide
```
Landing page wow-factor   → Aceternity UI (spotlight, beams, 3D cards)
SaaS / marketing site     → Magic UI (shimmer, animated gradients, blur-fade)
Text effects              → react-bits (BlurText, SplitText, GradientText)
App dashboard primitives  → shadcn/ui (accessible, headless, own the code)
Popovers / tooltips       → Floating UI (positioning + animation)
Physics interactions      → React Spring (drag, bounce, spring curves)
```

---

## App Router Patterns

### Server vs Client
```tsx
// DEFAULT: Server Component — async, no directive
export default async function Page() {
  const [user, stats] = await Promise.all([fetchUser(), fetchStats()])
  return (
    <>
      <StaticShell />
      <Suspense fallback={<Skeleton />}><DataSection data={stats} /></Suspense>
      <AnimatedClient />   {/* only this leaf needs 'use client' */}
    </>
  )
}
```

---

## Performance — top rules

```tsx
// Parallel fetch — never waterfall
const [a, b] = await Promise.all([fetchA(), fetchB()])

// Dynamic import heavy components
const Chart = dynamic(() => import('./Chart'), { ssr: false, loading: () => <ChartSkeleton /> })

// Functional setState — stable, no stale closures
const add = useCallback((x: Item) => setItems(c => [...c, x]), [])

// Derive during render, NOT useEffect
const label = `${user.first} ${user.last}`

// useTransition for non-urgent updates
const [pending, start] = useTransition()
const onSearch = (q: string) => { setQ(q); start(() => setResults(filter(q))) }

// Immutable arrays
const sorted = items.toSorted((a, b) => a.name.localeCompare(b.name))

// Defer analytics
requestIdleCallback(() => analytics.track('event'))
```

---

## Accessibility
```tsx
<button aria-label="Close"><X aria-hidden /></button>
<div role="alert" aria-live="polite">{error}</div>
useEffect(() => { if (open) ref.current?.focus() }, [open])
// Tab through every interactive element before shipping.
```

---

## Checklist
```
Visual     □ Distinctive font  □ Token colors  □ No AI-purple  □ Purposeful layout
Animation  □ prefers-reduced-motion  □ GPU props only  □ Skeletons not spinners
States     □ Loading  □ Empty  □ Error  □ Hover  □ Focus  □ Disabled
A11y       □ Keyboard nav  □ aria-labels  □ 4.5:1 contrast
Perf       □ dynamic() heavy  □ Direct icon imports  □ next/image  □ next/font
Code       □ No console.log  □ No any  □ <200 lines/component  □ toSorted not sort()
```

---

## Red flags
```
❌ Purple/indigo hardcoded              → use project tokens
❌ import * as Icons from 'lucide-react'→ import { X } directly
❌ useEffect to sync derived state      → derive during render
❌ .sort() on state/props               → .toSorted()
❌ animate width/height/margin          → transform + opacity only
❌ <div onClick> no keyboard handler    → use <button>
❌ 'use client' on layout/page          → push to leaf component
❌ await A; await B (independent)       → Promise.all([A, B])
```
