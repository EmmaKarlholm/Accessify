"use server"

import React from "react"
import { WebsiteActionsContainer } from "@/components/dashboard/website-form-container"
import MainHeader from "@/components/ui/main-header"
import MainFooter from "@/components/ui/main-footer"

export default async function Page() {
  return (
    <div>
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
        <div className="flex flex-1 flex-col items-center justify-center rounded-xl border-2 border-dashed bg-slate-50/50">
          <p className="font-medium text-slate-500">
            Ruh roh no sites added yet
          </p>
        </div>
      </div>
      <MainFooter />
    </div>
  )
}
