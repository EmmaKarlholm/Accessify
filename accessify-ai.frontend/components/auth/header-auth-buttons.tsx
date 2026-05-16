"use client"

import * as React from "react"
import { Button } from "../ui/button"
import AuthContainer from "./auth-container"

type AuthForm = "login" | "register" 

export function HeaderAuthButtons() {
    const [open, setOpen] = React.useState(false)
    const [mode, setMode] = React.useState<AuthForm>("login")

    const openWith = (m: AuthForm) => {
        setMode(m)
        setOpen(true)
    }

    return (
      <>
        <Button
          onClick={() => openWith("login")}
          className="h-10 rounded-full bg-brand-accent px-6 text-lg text-ui-white md:bg-ui-moss-green md:text-text-dark"
        >
          Sign In
        </Button>

        <Button
          onClick={() => openWith("register")}
          className="hidden h-10 rounded-full bg-brand-accent px-6 text-lg text-ui-white md:inline-flex"
        >
          Create Account
        </Button>
        <AuthContainer
          open={open}
          onOpenChange={setOpen}
          initialMode={mode}
        ></AuthContainer>
      </>
    )
}