"use client"

import { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import AuthContainer from "../auth/auth-container"

export function CreateAccountFormButton({ btnText }: { btnText: string }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button
        className="h-10 rounded-full bg-brand-accent px-6 text-lg whitespace-nowrap text-brand-accent-foreground hover:bg-btn-primary-2-hover active:bg-btn-primary-2-pressed"
        onClick={() => setOpen(true)}
      >
        {btnText}
      </Button>

      <AuthContainer
        open={open}
        onOpenChange={setOpen}
        initialMode="register"
      />
    </>
  )
}