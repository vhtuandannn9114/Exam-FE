---
description: "Next.js performance: bundle size, re-renders, Turbopack, dynamic imports, Server Components"
globs: ["**/*.ts", "**/*.tsx", "**/*.js", "**/*.jsx"]
alwaysApply: false
---
# Next.js Performance

> Extends common performance rules with Next.js and React specific optimizations.

## Bundle Size (CRITICAL)

Import icons and components directly — never from barrel files:

```typescript
// CORRECT — direct import
import { Check, X } from 'lucide-react'

// WRONG — loads 1,500+ modules
import * as Icons from 'lucide-react'
```

Enable `optimizePackageImports` in `next.config.ts`:

```typescript
const config: NextConfig = {
  experimental: {
    optimizePackageImports: ['lucide-react', '@radix-ui/react-icons'],
  },
}
```

## Dynamic Imports for Heavy Components

```typescript
import dynamic from 'next/dynamic'

const Chart = dynamic(() => import('./Chart'), {
  ssr: false,
  loading: () => <ChartSkeleton />,
})

// Preload on hover for perceived speed
const preload = () => void import('./Chart')
<button onMouseEnter={preload} onClick={open}>Open Chart</button>
```

## Turbopack (Next.js 15+ default)

```bash
pnpm dev        # Turbopack is on by default — fastest HMR
pnpm build      # Production build
```

Only disable Turbopack (`--no-turbopack`) if hitting a plugin-specific bug.

## Re-render Prevention

```typescript
// Functional setState — stable callbacks, no stale closures
const addItem = useCallback((item: Item) => {
  setItems(curr => [...curr, item])  // No items in deps array
}, [])

// Derive state during render — NOT in useEffect
const fullName = `${user.firstName} ${user.lastName}`
// NOT: useEffect(() => setFullName(...), [user])

// Primitive deps — NOT objects
useEffect(() => { track(id) }, [id])  // NOT [user]

// Split useMemo for independent computations
const filtered = useMemo(() => items.filter(...), [items, category])
const sorted   = useMemo(() => filtered.toSorted(...), [filtered, order])
```

## useTransition for Non-Urgent Updates

```typescript
const [isPending, startTransition] = useTransition()

const handleSearch = (query: string) => {
  setInputValue(query)          // Urgent — update input immediately
  startTransition(() => {
    setFilteredResults(...)     // Non-urgent — deferred
  })
}
```

## Non-blocking Side Effects

```typescript
// Defer analytics/logging to idle time
function handleClick() {
  performAction()
  requestIdleCallback(() => analytics.track('clicked'))
}
```

## Server-Side: Use after() for Non-blocking Ops

```typescript
import { after } from 'next/server'

export async function POST(req: Request) {
  await updateDatabase(req)
  after(async () => { await logAnalytics() })  // Fires after response
  return Response.json({ ok: true })
}
```
