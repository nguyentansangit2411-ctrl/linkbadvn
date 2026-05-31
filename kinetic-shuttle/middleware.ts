import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'

export async function middleware(req: NextRequest) {
  let res = NextResponse.next({
    request: {
      headers: req.headers,
    },
  })

  // ── 1. Chặn UA bot rõ ràng ──────────────────────────────────
  const ua = req.headers.get('user-agent') ?? ''
  const blockedUA = ['curl/', 'python-requests', 'wget/', 'Go-http-client', 'libwww-perl']
  if (!ua || blockedUA.some(b => ua.toLowerCase().includes(b.toLowerCase()))) {
    return new NextResponse('Forbidden', { status: 403 })
  }

  // ── 2. Bảo vệ route /admin bằng Supabase Auth ───────────────
  if (req.nextUrl.pathname.startsWith('/admin')) {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return req.cookies.getAll()
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) => req.cookies.set(name, value))
            res = NextResponse.next({
              request: req,
            })
            cookiesToSet.forEach(({ name, value, options }) =>
              res.cookies.set(name, value, options)
            )
          },
        },
      }
    )
    const { data: { session } } = await supabase.auth.getSession()
    if (!session && req.nextUrl.pathname !== '/admin/login') {
      return NextResponse.redirect(new URL('/admin/login', req.url))
    }
  }

  // ── 3. Security headers ──────────────────────────────────────
  res.headers.set('X-Frame-Options', 'DENY')
  res.headers.set('X-Content-Type-Options', 'nosniff')
  res.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains')
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  res.headers.set('Content-Security-Policy', [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://vercel.live https://va.vercel-scripts.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https://*.supabase.co https://blob:",
    "connect-src 'self' https://*.supabase.co https://*.upstash.io https://vitals.vercel-insights.com",
    "frame-ancestors 'none'",
  ].join('; '))

  return res
}

export const config = {
  matcher: [
    '/api/track-click',
    '/api/products',
    '/admin/:path*',
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}

