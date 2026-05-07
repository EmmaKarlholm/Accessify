import LoadingContainer from "@/components/loading/loading-container"
import { cookies } from "next/headers"
import * as React from "react"

export default async function Loading() {
  const cookieStore = await cookies()
  const userData = cookieStore.get("userData")?.value

  let userId: string | null = null

  if (userData) {
    const decoded = decodeURIComponent(userData)
    const parsed = JSON.parse(decoded)
    userId = parsed?.id ?? null
  }

  return userId ? <LoadingContainer userId={userId} /> : null
}
