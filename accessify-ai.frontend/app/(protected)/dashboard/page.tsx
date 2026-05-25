import React from "react"
import { fetchWebsites } from "@/app/actions/get-websites"
import { WebsitesContainer } from "@/components/dashboard/websites-container"
import { GetUserWebsiteSummaryResponse } from "@/lib/api/generated/models/getUserWebsiteSummaryResponse"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "My websites",
}

export default async function Page() {
  let websites: GetUserWebsiteSummaryResponse[]
  try {
    websites = await fetchWebsites()
  } catch {
    websites = []
  }

  return (
    <main id="main-content">
      <WebsitesContainer websites={websites} />
    </main>
  )
}
