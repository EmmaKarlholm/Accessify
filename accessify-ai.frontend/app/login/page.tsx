import AuthContainer from "@/components/auth/auth-container"
import React from "react"

type LoginPageProps = {
  searchParams: Promise<{ mode?: string }>
}

export default async function Page({ searchParams }: LoginPageProps) {
  const { mode } = await searchParams
  const initialMode = mode === "register" ? "register" : "login"
  return (
    <div className="h-screen bg-[url('https://images.unsplash.com/photo-1496070242169-b672c576566b?q=80&w=1043&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center">
      <AuthContainer initialMode={initialMode} />
    </div>
  )
}
