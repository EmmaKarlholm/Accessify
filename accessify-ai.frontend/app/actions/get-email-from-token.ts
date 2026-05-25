"use server"

export async function getResetPasswordEmail(
  userId: string,
  token: string
) {
  const baseUrl = process.env.PROXY_HTTPS

  const result = await fetch(
    `${baseUrl}/api/users/reset-password/email?userId=${encodeURIComponent(userId)}&token=${encodeURIComponent(token)}`,
    {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    }
  )

  if (!result.ok) {
    return { success: false, email: null }
  }

  const data = await result.json()
  return { success: true, email: data.email as string }
}
