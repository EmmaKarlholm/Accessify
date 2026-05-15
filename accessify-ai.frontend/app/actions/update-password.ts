"use server"

import { cookies } from "next/headers"
import { setUserCookieFromUpdateResponse } from "./auth"

export async function updatePassword(
  currentPassword: string,
  newPassword: string
) {
  const proxyUrl = process.env.PROXY_HTTPS

  if (!proxyUrl) {
    console.log("PROXY_HTTPS environment variable is not set.")
    throw new Error("Internal Server Error")
  }

  const cookieStore = await cookies()
  const userCookies = cookieStore
    .getAll()
    .map(c => `${c.name}=${c.value}`)
    .join("; ")

  const result = await fetch(`${proxyUrl}/api/users/password`, {
    method: "PATCH",
    body: JSON.stringify({ currentPassword, newPassword }),
    headers: {
      "Content-Type": "application/json",
      Cookie: userCookies,
    },
  })

  if (!result.ok) {
    if (result.status === 400) {
      const error = await result.json()

      // FluentValidation errors
      if (error.errors) {
        return { success: false, validationErrors: error.errors }
      }

      // Microsoft Identity errors
      if (error.identityErrors) {
        const validationErrors: Record<string, string[]> = {
          password: error.identityErrors.map((error: { description: string }) => error.description)
        }
        return { success: false, validationErrors }
      }

      return { success: false, message: "Failed to update password" }
    }

    if (result.status === 401) {
      return { success: false, message: "Unauthorized" }
    }

    return { success: false, message: "Failed to update password" }
  }

  await setUserCookieFromUpdateResponse(result)

  return { success: true, message: "Password successfully updated" }
}
