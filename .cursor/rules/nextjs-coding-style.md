---
description: "Next.js/TypeScript coding style: immutability, file size, error handling, strict types"
globs: ["**/*.ts", "**/*.tsx", "**/*.js", "**/*.jsx"]
alwaysApply: false
---
# Next.js / TypeScript Coding Style

> Extends common coding style rules with Next.js and TypeScript specific content.

## Immutability (CRITICAL)

NEVER mutate state, props, or arrays directly:

```typescript
// WRONG
user.name = newName
items.sort()

// CORRECT
const updatedUser = { ...user, name: newName }
const sortedItems = items.toSorted()
```

## File Organization

- **Components**: max 200 lines → split into sub-components
- **Hooks**: max 100 lines → extract sub-hooks
- **Pages**: max 80 lines → extract feature components
- Organize by **feature/domain**, not by type

## TypeScript Strict Mode

Always use strict TypeScript — no `any`, no `@ts-ignore`:

```typescript
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  }
}
```

## Error Handling

Use try/catch for all async operations. Never swallow errors silently:

```typescript
try {
  const result = await riskyOperation()
  return result
} catch (error) {
  console.error('Operation failed:', error)
  throw new Error('User-friendly message')
}
```

## Input Validation

Always validate at system boundaries using Zod:

```typescript
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
})

const validated = schema.parse(input)
```

## Console.log

- No `console.log` in production code
- Hooks will warn automatically on file edit
