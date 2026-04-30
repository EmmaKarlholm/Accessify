"use server"

import { cookies } from "next/headers"

export async function deleteWebsite(guid: string) {
  const proxyUrl = process.env.PROXY_HTTPS

  if (!proxyUrl) {
    console.error("PROXY_HTTPS environment variable is not set.")
    throw new Error("Internal Server Error")
  }

  const cookieStore = await cookies()
  const userCookies = cookieStore
    .getAll()
    .map(c => `${c.name}=${c.value}`)
    .join("; ")

  const result = await fetch(`${proxyUrl}/api/websites/${guid}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Cookie: userCookies,
    },
  })

  if (!result.ok) {
    if (result.status === 404) {
      return { success: false, message: "Website not found or already deleted" }
    }

    if (result.status === 401) {
      return { success: false, message: "Unauthorized" }
    }

    if (result.status === 400) {
      const error = await result.text()
      return { success: false, message: error || "Bad Request" }
    }

    return { success: false, message: "Failed to delete website" }
  }

  const message = await result.text()
  return { success: true, message: message }
}