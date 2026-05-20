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
      const errorMessage = await response.text()

      return {
        success: false,
        type: "CONFLICT",
        message: errorMessage || "This action could not be finished.",
      }
    }

    return {
      success: false,
      type: "GENERAL",
      message: "Failed to add website. Please try again.",
    }
  }

  const data = await response.json()

  let scanResponse: Response | undefined

  try {
    scanResponse = await fetch(`${proxyUrl}/api/scans`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: userCookies,
      },
      body: JSON.stringify({ userWebsiteId: data.siteId }),
    })
  } catch {
    return {
      success: false,
<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
      type: "SCAN_START_FAILED",
      message: "Website added, but scan could not be started.",
      siteId: data.siteId,
=======
      type: "GENERAL",
      message: "Website added, but scan could not be started.",
>>>>>>> b380986 (redesigned the check, the check now happens before the next page evn rnders so you dont get stuck on a 0 issues found page)
=======
      type: "SCAN_START_FAILED",
      message: "Website added, but scan could not be started.",
      siteId: data.siteId,
>>>>>>> 67e1342 (changed error code type from general to whats acually happening, aka "failed to start")
=======
      type: "GENERAL",
      message: "Website added, but scan could not be started.",
>>>>>>> 481b62b (redesigned the check, the check now happens before the next page evn rnders so you dont get stuck on a 0 issues found page)
    }
  }

  if (scanResponse.status === 503) {
    return {
      success: false,
<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
      type: "SCAN_START_FAILED",
      message: "Target website could not be reached.",
      siteId: data.siteId,
=======
      type: "GENERAL",
      message: "Target website could not be reached.",
>>>>>>> b380986 (redesigned the check, the check now happens before the next page evn rnders so you dont get stuck on a 0 issues found page)
=======
      type: "SCAN_START_FAILED",
      message: "Target website could not be reached.",
      siteId: data.siteId,
>>>>>>> 67e1342 (changed error code type from general to whats acually happening, aka "failed to start")
=======
      type: "GENERAL",
      message: "Target website could not be reached.",
>>>>>>> 481b62b (redesigned the check, the check now happens before the next page evn rnders so you dont get stuck on a 0 issues found page)
    }
  }

  if (!scanResponse.ok && scanResponse.status !== 202) {
    return {
      success: false,
<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
      type: "SCAN_START_FAILED",
      message: "Website added, but scan could not be started.",
      siteId: data.siteId,
=======
      type: "GENERAL",
      message: "Website added, but scan could not be started.",
>>>>>>> b380986 (redesigned the check, the check now happens before the next page evn rnders so you dont get stuck on a 0 issues found page)
=======
      type: "SCAN_START_FAILED",
      message: "Website added, but scan could not be started.",
      siteId: data.siteId,
>>>>>>> 67e1342 (changed error code type from general to whats acually happening, aka "failed to start")
=======
      type: "GENERAL",
      message: "Website added, but scan could not be started.",
>>>>>>> 481b62b (redesigned the check, the check now happens before the next page evn rnders so you dont get stuck on a 0 issues found page)
    }
  }

  redirect(`/accessibility-dashboard/${data.siteId}`)
}
