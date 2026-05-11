import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

//proxy
export function proxy(request: NextRequest) {
  // Intercept all requests and check if they are authenticated, redirect them to correct page
  const token = request.cookies.get("accessify_auth")?.value
  const hasValidToken = Boolean(token && token !== "undefined" && token !== "null")
  const pathname = request.nextUrl.pathname
  const isLoginPage = pathname.startsWith("/login")
  const isAboutPage = pathname.startsWith("/about")
  const isWcagPage = pathname.startsWith("/wcag")
  const isRootPage = pathname === "/"
  const isPublicPage = isRootPage || isLoginPage || isAboutPage || isWcagPage

  if (hasValidToken && isLoginPage) {
    return NextResponse.redirect(new URL("/", request.url))
  }

  if (hasValidToken && isRootPage) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  if (!hasValidToken && !isPublicPage) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|reset-password|account-deletion-successful|auth|settings|.*\\..*).*)",
  ],
}