"use server"

export async function forgotPasswordAction(formData: { email: string }) {
  // Send password reset request
  const baseUrl = process.env.PROXY_HTTPS

  const result = await fetch(`${baseUrl}/api/users/forgot-password`, {
    method: "POST",
    body: JSON.stringify(formData),
    headers: { "Content-Type": "application/json" },
  })

  if (!result.ok) {
    return { success: false, message: result.statusText }
  }

  return { success: true, message: result.statusText }
}
