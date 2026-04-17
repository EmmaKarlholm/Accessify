"use server"

import { ResetPasswordRequest } from "@/lib/api/generated/models/resetPasswordRequest"

export async function resetPasswordAction(formData: ResetPasswordRequest) {
  // Send password reset request
  const baseUrl = process.env.PROXY_HTTPS

  const result = await fetch(`${baseUrl}/api/users/reset-password`, {
    method: "POST",
    body: JSON.stringify(formData),
    headers: { "Content-Type": "application/json" },
  })

  if (!result.ok) {
    return { success: false, message: await result.text() }
  }

  return { success: true, message: await result.text() }
}
