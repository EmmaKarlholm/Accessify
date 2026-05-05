import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

//proxy
export function proxy(request: NextRequest) {
  // Intercept all requests and check if they are authenticated, redirect them to correct page
  const token = request.cookies.get("accessify_auth")?.value
  const hasValidToken = Boolean(token && token !== "undefined" && token !== "null")
  const isLoginPage = request.nextUrl.pathname.startsWith("/login")
  const isRootPage = request.nextUrl.pathname === "/"

  if (hasValidToken && isLoginPage) {
    return NextResponse.redirect(new URL("/", request.url))
  }

  if (hasValidToken && isRootPage) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  if (!hasValidToken && !isLoginPage && !isRootPage) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|reset-password|account-deletion-successful|auth|settings|.*\\..*).*)",
  ],
}