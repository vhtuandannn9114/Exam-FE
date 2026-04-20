---
description: "Next.js/React patterns: App Router, Server/Client components, state management, data fetching, animations"
globs: ["**/*.ts", "**/*.tsx"]
alwaysApply: false
---
# Next.js / React Patterns

> Extends common patterns with Next.js App Router, React, and animation-specific content.

## Server vs Client Components

Default to **Server Components**. Add `'use client'` only when needed:

```typescript
// Server Component (default) — data fetching, no interactivity
export default async function Page() {
  const data = await fetchData()
  return <UI data={data} />
}

// Client Component — animations, events, browser APIs
'use client'
import { motion } from 'framer-motion'
export function AnimatedCard() { ... }
```

**Rule**: Push `'use client'` as deep (leaf) as possible.

## Parallel Data Fetching

Never waterfall independent fetches:

```typescript
// CORRECT — parallel
const [user, stats] = await Promise.all([fetchUser(), fetchStats()])

// WRONG — sequential waterfall
const user = await fetchUser()
const stats = await fetchStats()
```

## Compound Components

```typescript
<Card>
  <Card.Header><Card.Title>Revenue</Card.Title></Card.Header>
  <Card.Body><Chart /></Card.Body>
</Card>
```

## Container / Presentation Split

```typescript
// Container: data
export async function ProductListContainer() {
  const products = await fetchProducts()
  return <ProductList products={products} />
}

// Presentation: pure UI
export function ProductList({ products }: Props) {
  if (!products.length) return <EmptyState />
  return <ul>{products.map(p => <ProductCard key={p.id} product={p} />)}</ul>
}
```

## State Management — Choose the Simplest

```
useState/useReducer     → component-local UI state
Lifted state            → 2–3 sibling components
React Context           → theme, auth, locale (read-heavy)
URL state               → filters, pagination (searchParams)
TanStack Query / SWR    → remote data with caching
Zustand                 → complex global client state
```

Never prop-drill deeper than 3 levels.

## Custom Hooks

```typescript
// hooks/use-debounce.ts
export function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState<T>(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}
```

## API Response Format

```typescript
interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  meta?: { total: number; page: number; limit: number }
}
```

## Animation Patterns (Framer Motion)

```typescript
// Shared variants — import from lib/animations.ts
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

// Always respect prefers-reduced-motion
const reducedMotion = useReducedMotion()
<motion.div variants={reducedMotion ? undefined : fadeUp} />
```
