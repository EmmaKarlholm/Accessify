"use server"

import React from "react"
import { WebsiteActionsContainer } from "@/components/dashboard/website-form-container"
import MainHeader from "@/components/ui/main-header"
import MainFooter from "@/components/ui/main-footer"
import WebsiteCard from "@/components/dashboard/website-card"
import { GetWebsitesResponse } from "@/lib/api/generated/models"
import { fetchWebsites } from "@/app/actions/get-websites"

export default async function Page() {
  let websites: GetWebsitesResponse[]
  try {
    websites = await fetchWebsites()
  } catch {
    websites = []
  }

  return (
    <>
      <MainHeader />
      <div className="flex min-h-svh flex-col gap-8 p-10 [background:linear-gradient(90deg,#8BAE6B_2%,#CBFBB5_100%)]">
        <div className="flex items-center justify-between border-b pb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Dooby dooby you are on dashboard
            </h1>
            <p className="text-muted-foreground">
              Manage your monitored websites here.
            </p>
          </div>
          <WebsiteActionsContainer />
        </div>
        <div className="flex flex-1 flex-row items-center justify-center gap-4 rounded-xl border-2 border-dashed bg-slate-50/50">
          {websites.length === 0 ? (
            <div className="flex flex-col gap-4">
              <p>Ruh Roh, No Websites!</p>
              <WebsiteActionsContainer />
            </div>
          ) : (
            websites.map(website => (
              <WebsiteCard
                key={website.baseUrl}
                title={website.title}
                baseUrl={website.baseUrl}
                imageUrl={null}
              />
            ))
          )}
        </div>
      </div>
      <MainFooter />
    </>
  )
}
