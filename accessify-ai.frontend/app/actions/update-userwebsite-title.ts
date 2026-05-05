"use server"

import { cookies } from "next/headers"

export async function updateWebsiteTitle(guid: string, title: string) {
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

  const result = await fetch(`${proxyUrl}/api/websites/title/${guid}`, {
    method: "PATCH",
    body: JSON.stringify({ title }),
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

    if (result.status === 409) {
      const error = await result.text()
      return { success: false, message: error }
    }

    return { success: false, message: "Failed to update website title" }
  }

  return { success: true, message: "Website title successfully updated" }
}