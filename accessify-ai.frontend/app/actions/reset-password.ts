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
    if (result.status === 400) {
      const error = await result.json()

      if (error.errors) {
        return { success: false, validationErrors: error.errors }
      }
    }

    return { success: false, message: await result.text() }
  }

  const data = await result.json()
  return {
    success: true,
    email: data.email as string
  }
}
