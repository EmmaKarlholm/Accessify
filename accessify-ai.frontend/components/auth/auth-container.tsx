"use client"
import { LoginForm } from "@/components/auth/login-form"
import { RegistrationForm } from "./registration-form"
import React from "react"
import { Dialog, DialogContent } from "../ui/dialog"
import { ForgotPasswordForm } from "./forgot-password-form"

type AuthForm = "login" | "register" | "forgot-password"

export default function AuthContainer() {
  const [mode, setMode] = React.useState<AuthForm>("login")

  const renderForm = () => {
    switch (mode) {
      case "login":
        return (
          <LoginForm
            switchToRegisterAction={() => setMode("register")}
            switchToForgotPasswordAction={() => setMode("forgot-password")}
          />
        )

      case "register":
        return <RegistrationForm switchToLoginAction={() => setMode("login")} />
      case "forgot-password":
        return (
          <ForgotPasswordForm
            switchToRegisterAction={() => setMode("register")}
            switchToLoginAction={() => setMode("login")}
          />
        )
    }
  }

  return (
    <div className="flex min-h-svh p-6">
      <Dialog open>
        <DialogContent showCloseButton={false}>{renderForm()}</DialogContent>
      </Dialog>
    </div>
  )
}
