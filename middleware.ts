import { NextRequest, NextResponse } from 'next/server'

// صفحات لا تحتاج تسجيل دخول
const PUBLIC_PATHS = [
  '/signin',
  '/signup',
  '/forgot-password',
  '/verification-method',
  '/verify',
  '/verification-forgetPassword',
]

// Safe cookie parsing
function safeParseCookie(value: string | undefined): string | undefined {
  if (!value) return undefined
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

// middleware
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // السماح لو المسار يبدأ بأي من الـ PUBLIC_PATHS
  if (PUBLIC_PATHS.some((path) => pathname.startsWith(path))) {
    return NextResponse.next()
  }

  // التحقق من وجود جلسة دخول (كوكي) وانتهائها
  const session = safeParseCookie(request.cookies.get('ziyara_auth')?.value)
  const expRaw = safeParseCookie(request.cookies.get('ziyara_auth_exp')?.value)

  let now = Math.floor(Date.now() / 1000)
  let exp: number | undefined
  let isExpired = false
  let isLoggedIn = false

  try {
    exp = expRaw ? parseInt(expRaw, 10) : undefined
    isExpired = !!exp && Number.isFinite(exp) && exp <= now
    isLoggedIn = Boolean(session) && !isExpired
  } catch {
    isLoggedIn = false
    isExpired = true
  }

  // ✅ لو مسجل دخول وحاول يفتح صفحات عامة → /home
  if (isLoggedIn && (pathname === '/' || pathname.startsWith('/signin') || pathname.startsWith('/signup'))) {
    return NextResponse.redirect(new URL('/home', request.url))
  }

  // ❌ لو مش مسجل دخول وحاول يفتح صفحات محمية → /
  if (!isLoggedIn && pathname.startsWith('/home')) {
    return NextResponse.redirect(new URL('/', request.url)) // الرئيسية العامة
  }

  return NextResponse.next()
}

// استثناء الـ static والـ api
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|public|api).*)',
  ],
}
