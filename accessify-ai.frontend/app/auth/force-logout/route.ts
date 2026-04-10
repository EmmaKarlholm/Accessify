import { cookies, headers } from "next/headers"
import { redirect } from "next/navigation"
import { NextRequest } from "next/server"

export async function GET(request: NextRequest) {
  // Make sure this request is made from our client side, that it has a referer.
  const headersList = await headers()
  const fetchSite = headersList.get("sec-fetch-site")
  const reason = request.nextUrl.searchParams.get("reason")

  if (reason !== "session-invalid" || fetchSite !== "same-origin") {
    return new Response("Invalid request", { status: 400 })
  }

  // Delete the backend and user cookie, send the user to the shadow realm (login)
  const cookieBackend = "accessify_auth"
  const cookieUser = "userData"

  const cookieStore = await cookies()

  cookieStore.delete(cookieBackend)
  cookieStore.delete(cookieUser)

  redirect("/login")
}
