"use client"
import { BugReportForm, LoginForm } from "@/components/login-form"
import { Button } from "@/components/ui/button"
import React from "react"

export default function Page() {
  const [isDialogOpen, setIsDialogOpen] = React.useState(true)
  return (
    <div className="flex min-h-svh p-6">
      <h1>HELLO YOU ARE ON LOGIN PAGE</h1>
      <LoginForm open={isDialogOpen} onOpenChangeAction={setIsDialogOpen} />
    </div>
  )
}
