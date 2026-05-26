"use client"
import { LoginForm } from "@/components/auth/login-form"
import { RegistrationForm } from "./registration-form"
import * as React from "react"
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog"
import { ForgotPasswordForm } from "./forgot-password-form"

type AuthForm = "login" | "register" | "forgot-password"

type AuthContainerProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialMode?: AuthForm
}

export default function AuthContainer({
  open,
  onOpenChange,
  initialMode = "login",
}: AuthContainerProps) {
  const [mode, setMode] = React.useState<AuthForm>(initialMode)

  React.useEffect(() => {
    if (open) {
      setTimeout(() => setMode(initialMode), 0)
    }
  }, [open, initialMode])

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
    <div>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          onInteractOutside={e => e.preventDefault()}
          className="md:top-1/2 md:right-auto md:left-1/2 md:w-full md:max-w-xl md:-translate-x-1/2 md:-translate-y-1/2 md:px-20 md:py-10"
        >
          <DialogTitle className="sr-only">Authentication</DialogTitle>
          {renderForm()}
        </DialogContent>
      </Dialog>
    </div>
  )
}
