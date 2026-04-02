"use client"
import { LoginForm } from "@/components/auth/login-form"
import { Button } from "@/components/ui/button"
import React from "react"

export default function AuthContainer() {
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)
  return (
    <div className="flex min-h-svh p-6">
      <Button onClick={() => setIsDialogOpen(true)}>Login</Button>
      <LoginForm open={isDialogOpen} onOpenChangeAction={setIsDialogOpen} />
    </div>
  )
}
