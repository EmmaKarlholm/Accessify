import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const userId = searchParams.get("userId")
  const token = searchParams.get("token")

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
    const response = await fetch(`${proxyUrl}/api/account`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Cookie: userCookies,
      },
      body: JSON.stringify({ userId, token }),
    })

    if (!response.ok) {
      return new NextResponse(
        "Failed to delete account. This link may have expired or is invalid.",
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
