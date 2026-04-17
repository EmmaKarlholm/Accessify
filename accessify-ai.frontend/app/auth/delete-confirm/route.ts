import { cookies, headers } from "next/headers"
import { redirect } from "next/navigation"
import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const userId = searchParams.get("UserId") ?? searchParams.get("userId")
  const token = searchParams.get("Token") ?? searchParams.get("token")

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

  try {
    const backendParams = new URLSearchParams({
      UserId: userId,
      Token: token,
    })
    const backendUrl = `${proxyUrl}/api/users/confirm?${backendParams.toString()}`

    const response = await fetch(backendUrl, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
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
