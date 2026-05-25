"use client"

import AuthContainer from "@/components/auth/auth-container"
import { useState } from "react"

export function SigninModal() {
  const [open, setOpen] = useState(true)

  return (
    <AuthContainer open={open} onOpenChange={setOpen} initialMode="login" />
  )
}