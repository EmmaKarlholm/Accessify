"use server"

import { UserResponse } from "@/lib/api/generated/models"
import { cookies } from "next/headers"

export async function updateUsername(username: string) {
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

  const result = await fetch(`${proxyUrl}/api/users/username`, {
    method: "PATCH",
    body: JSON.stringify({ username }),
    headers: {
      "Content-Type": "application/json",
      Cookie: userCookies,
    },
  })

  if (!result.ok) {
    if (result.status === 400) {
      const error = await result.json()
      return { success: false, validationErrors: error.errors }
    }

    if (result.status === 401) {
      return { success: false, message: "Unauthorized" }
    }

    return { success: false, message: "Failed to update username" }
  }

  const meResult = await fetch(`${proxyUrl}/api/users/me`, {
    headers: {
      Cookie: userCookies,
    },
  })

  if (meResult.ok) {
    const userData: UserResponse = await meResult.json()
    cookieStore.set("userData", JSON.stringify(userData), { path: "/" })
  }

  return { success: true, message: "Username successfully updated" }
}
