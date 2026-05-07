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
            <Button onClick={() => openWith("login")} className="h-11 rounded-full bg-accent px-6 text-lg text-black">
                Sign In
            </Button>

            <Button onClick={() => openWith("register")} className="h-11 rounded-full bg-accent-shade-500 px-6 text-lg text-white">
                Create Account
            </Button>
            <AuthContainer open={open} onOpenChange={setOpen} initialMode={mode}></AuthContainer>
        </>
    )
}