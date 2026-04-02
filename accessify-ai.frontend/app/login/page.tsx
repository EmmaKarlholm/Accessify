import AuthContainer from "@/components/auth/auth-container"
import React from "react"

export default function Page() {
  return (
    <div className="flex min-h-svh p-6">
      <h1>HELLO YOU ARE ON LOGIN PAGE</h1>
      <AuthContainer />
    </div>
  )
}
