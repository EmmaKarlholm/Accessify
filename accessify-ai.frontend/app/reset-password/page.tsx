import { ResetPasswordForm } from "@/components/auth/reset-password-form"
import React from "react"

export default async function Page({
  searchParams,
}: {
  searchParams: { token: string; userId: string }
}) {
  const params = await searchParams
  return (
    <div className="h-screen bg-[url('https://images.unsplash.com/photo-1496070242169-b672c576566b?q=80&w=1043&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center">
      <ResetPasswordForm token={params.token} userId={params.userId} />
    </div>
  )
}
