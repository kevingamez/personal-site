// Origin allowlist for /api/chat: which browser origins may call the endpoint.

// ───────── Origin allowlist ─────────

// The Amplify hosts are this app's production and preview leader URLs: stable
// across deploys, they only change if the Amplify app itself is recreated.
const ALLOWED_ORIGINS = new Set([
  'https://kevingamez.co',
  'https://www.kevingamez.co',
  'https://personal-site-lgys2o.amplify.app',
  'https://preview-ymux--personal-site-lgys2o.amplify.app',
])

// `next dev` serves :3000, `pnpm preview` serves :4321. Never accepted on a
// deployment: there a "localhost" origin is some other program on a visitor's
// machine driving the endpoint through their browser.
// Amplify gives server code AMPLIFY_APP_NAME on every deployment, never locally.
const LOCAL_ORIGINS = new Set(
  process.env.AMPLIFY_APP_NAME
    ? []
    : [
        'http://localhost:3000',
        'http://127.0.0.1:3000',
        'http://localhost:4321',
        'http://127.0.0.1:4321',
      ]
)

export function isOriginAllowed(origin: string | null): boolean {
  if (!origin) return false
  return ALLOWED_ORIGINS.has(origin) || LOCAL_ORIGINS.has(origin)
}
