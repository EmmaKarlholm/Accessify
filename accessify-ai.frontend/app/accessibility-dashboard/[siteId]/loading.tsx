import LoadingContainer from "@/components/loading/loading-container"
import { ScanIdResponseDto } from "@/lib/api/generated/models"
import { cookies } from "next/headers"
import * as React from "react"

export default async function Loading({
  params,
}: {
  params: Promise<{ siteId: string }>
}) {
  const { siteId } = await params

  const cookieName = "accessify_auth"
  const cookieStore = await cookies()
  const userCookies = cookieStore.get(cookieName)?.value

  const proxyUrl = process.env.PROXY_HTTPS
  const response = await fetch(`${proxyUrl}/api/scans/me/${siteId}`, {
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      Cookie: `${cookieName}=${userCookies}`,
    },
  })

  const scanData: ScanIdResponseDto = await response.json()

  const userData = cookieStore.get("userData")?.value

  let userId: string | null = null

  if (userData) {
    const decoded = decodeURIComponent(userData)
    const parsed = JSON.parse(decoded)
    userId = parsed?.id ?? null
  }

  return userId ? (
    <LoadingContainer userId={userId} scanId={scanData.scanId || ""} />
  ) : null
}
