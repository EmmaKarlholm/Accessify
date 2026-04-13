import { cookies, headers } from "next/headers"
import { redirect } from "next/navigation"
import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const userId = searchParams.get("UserId")
  const token = searchParams.get("Token")

  const headersList = await headers()
  const fetchSite = headersList.get("sec-fetch-site")

  if (fetchSite === "cross-origin") {
    return new Response("Invalid request", { status: 400 })
  }

  if (!userId || !token) {
    return new NextResponse("Invalid link: Missing user ID or token.", {
      status: 400,
    })
  }

  const proxyUrl = process.env.PROXY_HTTPS
  if (!proxyUrl) {
    return new NextResponse("Internal Server Error: Missing Proxy URL", {
      status: 500,
    })
  }

  const cookieStore = await cookies()
  const userCookies = cookieStore
    .getAll()
    .map((c) => `${c.name}=${c.value}`)
    .join("; ")

  try {
    const backendUrl = `${proxyUrl}/api/users/confirm?UserId=${userId}&Token=${token}`

    const response = await fetch(backendUrl, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Cookie: userCookies,
      },
    })

    if (!response.ok) {
      return new NextResponse(
        "Account deletion failed. The link may be invalid or expired.",
        { status: response.status }
      )
    }
  } catch (error) {
    console.error("Account deletion fetch error:", error)
    return new NextResponse("Could not connect to the backend server!", {
      status: 500,
    })
  }

  cookieStore.delete("accessify_auth")
  cookieStore.delete("userData")

  redirect("/account-deletion-successful")
}
