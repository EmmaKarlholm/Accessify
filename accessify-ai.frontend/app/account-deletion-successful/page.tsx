import React from "react"
import DeletionSuccessContainer from "@/components/auth/DeletionSuccessContainer"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Account deletion successful",
}

export default function AccountDeletionSuccessfulPage() {
  return (
    <main
      id="main-content"
      className="h-screen bg-[url('https://images.unsplash.com/photo-1496070242169-b672c576566b?q=80&w=1043&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center"
    >
      <DeletionSuccessContainer />
    </main>
  )
}
