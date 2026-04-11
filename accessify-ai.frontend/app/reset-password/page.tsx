import { ResetPasswordForm } from "@/components/auth/reset-password-form"
import React from "react"

export default async function Page({
  searchParams,
}: {
  searchParams: { token: string; userId: string }
}) {
  const params = await searchParams
  return <ResetPasswordForm token={params.token} userId={params.userId} />
}
