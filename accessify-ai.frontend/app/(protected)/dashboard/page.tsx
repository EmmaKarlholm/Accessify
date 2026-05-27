import React from "react"
import { fetchWebsites } from "@/app/actions/get-websites"
import { WebsitesContainer } from "@/components/dashboard/websites-container"
import { GetUserWebsiteSummaryResponse } from "@/lib/api/generated/models/getUserWebsiteSummaryResponse"
import { Metadata } from "next"
import { cookies } from "next/headers"
import { DataFlowCard } from "@/components/dashboard/data-flow-card"

export const metadata: Metadata = {
  title: "My Websites",
}

export default async function Page() {
  let websites: GetUserWebsiteSummaryResponse[]
  try {
    websites = await fetchWebsites()
  } catch {
    websites = []
  }

  const cookieStore = await cookies()
  let userId: string | null = null
  try {
    const raw = cookieStore.get("userData")?.value
    if (raw) {
      const parsed = JSON.parse(decodeURIComponent(raw))
      userId = parsed.id ?? null
    }
  } catch {}

  return (
    <main id="main_content">
      <DataFlowCard />
      <WebsitesContainer websites={websites} userId={userId} />
    </main>
  )
}
