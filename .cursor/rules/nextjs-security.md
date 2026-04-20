---
description: "Next.js security: Server Action auth, secret management, XSS, CSRF, input validation"
globs: ["**/*.ts", "**/*.tsx", "app/**/*"]
alwaysApply: false
---
# Next.js Security

> Extends common security rules with Next.js specific content.

## Server Actions — Always Authenticate

Server Actions are public API endpoints. Always verify auth inside each action:

```typescript
'use server'
import { auth } from '@/lib/auth'
import { z } from 'zod'

const schema = z.object({ name: z.string().min(1).max(100) })

export async function updateProfile(formData: FormData) {
  // 1. Authenticate
  const session = await auth()
  if (!session?.user) throw new Error('Unauthorized')

  // 2. Validate input
  const data = schema.parse({ name: formData.get('name') })

  // 3. Authorize
  if (session.user.id !== data.userId) throw new Error('Forbidden')

  // 4. Mutate
  await db.user.update({ where: { id: session.user.id }, data })
}
```

Never rely on middleware or page-level guards alone — actions can be called directly.

## Secret Management

```typescript
// NEVER hardcode
const apiKey = 'sk-proj-xxxxx'

// ALWAYS use env vars, validate at startup
const apiKey = process.env.OPENAI_API_KEY
if (!apiKey) throw new Error('OPENAI_API_KEY not configured')
```

## Environment Variables

- `NEXT_PUBLIC_*` — only for non-sensitive public values
- All secrets stay server-side (no `NEXT_PUBLIC_` prefix)
- Never commit `.env.local` — only commit `.env.example`

## XSS Prevention

- Never use `dangerouslySetInnerHTML` with user content
- Sanitize HTML with DOMPurify if rich text is needed
- Use `next/image` for images — never raw `<img src={userInput}>`

## Pre-commit Security Checklist

- [ ] No hardcoded API keys, tokens, or passwords
- [ ] All user inputs validated with Zod
- [ ] Server Actions check session before mutating
- [ ] Error messages don't leak sensitive internal details
- [ ] No `console.log` with sensitive data
