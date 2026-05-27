"use client"

import { WebsiteActionsContainer } from "./website-form-container"
import WebsiteCard from "./website-card/website-card"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { useState } from "react"
import { GetUserWebsiteSummaryResponse } from "@/lib/api/generated/models/getUserWebsiteSummaryResponse"

type WebsitesContainerProps = {
  websites: GetUserWebsiteSummaryResponse[]
  userId: string | null
}

export function WebsitesContainer({
  websites,
  userId,
}: WebsitesContainerProps) {
  const [query, setQuery] = useState("")

  const filteredWebsites = websites.filter(
    website =>
      website.title.toLowerCase().includes(query.toLowerCase()) ||
      website.baseUrl.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="min-h-[60vh] flex-1 space-y-6 rounded-2xl bg-brand-primary p-5 md:p-7.5">
      <div className="flex flex-col gap-2 md:items-center md:justify-between lg:flex-row">
        <h1 className="text-[21px] font-bold md:text-2xl">My Websites</h1>
        <div className="flex items-center gap-2">
          <WebsiteActionsContainer />
          <div className="relative w-64">
            <Input
              placeholder="Search"
              className="h-10 rounded-full bg-ui-white px-2.5 pr-9 text-sm placeholder:text-text-dark"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            <Search className="absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-text-dark" />
          </div>
        </div>
      </div>

      {filteredWebsites.length === 0 ? (
        <p className="flex justify-center text-muted-foreground">
          Please click &quot;Add Website&quot; to get started.
        </p>
      ) : (
        <div className="grid justify-center gap-4 sm:grid-cols-[repeat(auto-fit,17rem)] sm:justify-start">
          {filteredWebsites.map(website => (
            <WebsiteCard
              key={website.baseUrl}
              guid={website.siteId}
              title={website.title}
              baseUrl={website.baseUrl}
              initialCardState={
                website.stillScanning && !website.accessibilityScore
                  ? "scanningState"
                  : "presentationState"
              }
              accessibilityScore={website.accessibilityScore}
              scanDateTime={website.lastestScanDateTime}
              userId={userId}
              scanId={website.scanId}
              imageUrl={`https://api.microlink.io/?url=${encodeURIComponent(website.baseUrl)}&screenshot=true&meta=false&embed=screenshot.url`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
