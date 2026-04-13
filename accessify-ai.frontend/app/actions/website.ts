"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { createWebsiteSchema, CreateWebsiteFormValues } from "@/lib/schemas"

export async function CreateWebsiteAction(payload: CreateWebsiteFormValues) {
  const validatedFields = createWebsiteSchema.safeParse(payload)

  if (!validatedFields.success) {
    return {
      success: false,
      message: validatedFields.error.issues[0].message,
    }
  }

  const { Title, BaseURL } = validatedFields.data

  const proxyUrl = process.env.PROXY_HTTPS

  const cookieStore = await cookies()
  const userCookies = cookieStore
    .getAll()
    .map((c) => `${c.name}=${c.value}`)
    .join("; ")

  let response

  try {
    //todo: we decided to extract the websites from users right?
    response = await fetch(`${proxyUrl}/api/websites`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: userCookies,
      },
      body: JSON.stringify({ Title, BaseURL }),
    })
  } catch {
    return { success: false, message: "Could not connect to the server." }
  }

  if (!response.ok) {
    if (response.status === 429) {
      return {
        success: false,
        type: "RATE_LIMIT",
        message:
          "Rate limit exceeded. Please wait a moment before adding more pages.",
      }
    }

    if (response.status === 409) {
      return {
        success: false,
        type: "CONFLICT",
        message: "This website has already been added to your dashboard.",
      }
    }

    return {
      success: false,
      type: "GENERAL",
      message: "Failed to add website. Please try again.",
    }
  }

  const data = await response.json()

  redirect(`/userDashboard/${data.siteId}`)
}
