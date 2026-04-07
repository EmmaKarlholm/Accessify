"use client"
import { LoginForm } from "@/components/auth/login-form"
import { RegistrationForm } from "./registration-form"
import { Button } from "@/components/ui/button"
import React from "react"

type AuthForm = "login" | "register"

export default function AuthContainer() {
  const [isLoginDialogOpen, setIsLoginDialogOpen] = React.useState(false)
  const [isRegistrationDialogOpen, setIsRegistrationDialogOpen] =
    React.useState(false)

  const switchAuthForm = (target: AuthForm) => {
    setIsLoginDialogOpen(target === "login")
    setIsRegistrationDialogOpen(target === "register")
  }

  return (
    <div className="flex min-h-svh p-6">
      <Button onClick={() => setIsLoginDialogOpen(true)}>Login</Button>
      <Button onClick={() => setIsRegistrationDialogOpen(true)}>
        Register
      </Button>

      <LoginForm
        open={isLoginDialogOpen}
        onOpenChangeAction={setIsLoginDialogOpen}
        /*onSwitchAuthFormAction={switchAuthForm}*/
      />

      <RegistrationForm
        open={isRegistrationDialogOpen}
        onOpenChangeAction={setIsRegistrationDialogOpen}
        onSwitchAuthFormAction={switchAuthForm}
      />
    </div>
  )
}
