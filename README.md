# Next.js Vercel Fix Example

This is a minimal Next.js (Pages Router) example configured to avoid the common
`BODY_NOT_A_STRING_FROM_FUNCTION` error on Vercel.

How to use:
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run locally:
   ```bash
   npm run dev
   ```
3. Deploy to Vercel (just `vercel` in project folder or connect the repo).

Key points:
- API routes under `pages/api/*` always return `res.status(...).json(...)` or send a string.
- Do NOT return raw objects from edge functions or App Router handlers without wrapping them in `Response` / `NextResponse`.

Files included:
- pages/index.js - frontend with buttons to call APIs
- pages/api/status.js - GET returns JSON status
- pages/api/toggle.js - POST toggles a pretend load and returns JSON
- styles/globals.css
- next.config.js, package.json

Environment:
- This example contains no secrets. If you integrate Firebase/Telegram later, keep secrets in Vercel Environment Variables.
