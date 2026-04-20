---
description: "Next.js testing: Vitest for unit/integration, Playwright for E2E, React Testing Library for components"
globs: ["**/*.test.ts", "**/*.test.tsx", "**/*.spec.ts", "**/*.spec.tsx", "**/e2e/**"]
alwaysApply: false
---
# Next.js Testing

> Extends common testing rules with Next.js and React specific content.

## Framework Stack

- **Unit / Integration**: Vitest + React Testing Library
- **E2E**: Playwright for critical user flows
- **Coverage target**: 80%+ on business logic and custom hooks

## Component Testing (RTL)

```typescript
import { render, screen, userEvent } from '@testing-library/react'
import { Button } from './button'

test('calls onClick when clicked', async () => {
  const user = userEvent.setup()
  const handleClick = vi.fn()

  render(<Button onClick={handleClick}>Click me</Button>)

  await user.click(screen.getByRole('button', { name: /click me/i }))
  expect(handleClick).toHaveBeenCalledOnce()
})
```

## Custom Hook Testing

```typescript
import { renderHook, act } from '@testing-library/react'
import { useDebounce } from './use-debounce'

test('debounces value updates', async () => {
  vi.useFakeTimers()
  const { result, rerender } = renderHook(
    ({ value }) => useDebounce(value, 300),
    { initialProps: { value: 'initial' } }
  )

  rerender({ value: 'updated' })
  expect(result.current).toBe('initial')

  act(() => vi.advanceTimersByTime(300))
  expect(result.current).toBe('updated')
  vi.useRealTimers()
})
```

## E2E with Playwright

```typescript
import { test, expect } from '@playwright/test'

test('user can complete checkout', async ({ page }) => {
  await page.goto('/products')
  await page.getByRole('button', { name: 'Add to cart' }).first().click()
  await page.getByRole('link', { name: 'Checkout' }).click()
  await expect(page).toHaveURL('/checkout')
})
```

## Animation Testing

When testing animated components, mock `framer-motion` to avoid timing issues:

```typescript
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => children,
}))
```

## Agent Support

- **tdd-guide** — use proactively for new features: write tests first (RED → GREEN → REFACTOR)
- **e2e-runner** — Playwright specialist for critical flows
