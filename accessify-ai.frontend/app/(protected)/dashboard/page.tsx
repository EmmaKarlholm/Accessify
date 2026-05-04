"use server"

import React from "react"
import { GetWebsitesResponse } from "@/lib/api/generated/models"
import { fetchWebsites } from "@/app/actions/get-websites"
import { WebsitesContainer } from "@/components/dashboard/websites-container"

export default async function Page() {
  let websites: GetWebsitesResponse[]
  try {
    websites = await fetchWebsites()
  } catch {
    websites = []
  }

  return (
    <>
      <WebsitesContainer websites={websites} />
    </>
  )
}
