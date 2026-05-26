"use server"

import { cookies } from "next/headers"

export async function triggerRescan(siteId: string) {
    const proxyUrl = process.env.PROXY_HTTPS

    const cookieName = "accessify_auth"
    const cookieStore = await cookies()
    const userCookies = cookieStore.get(cookieName)?.value
    let response: Response | undefined

    try {
      response = await fetch(`${proxyUrl}/api/scans`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Cookie: `${cookieName}=${userCookies}`,
        },
        body: JSON.stringify({ userWebsiteId: siteId }),
      })
    } catch {
      return { success: false, message: "Request failed" }
    }

    if (response.status === 202) {
      return { success: true, message: "Scan job started" }
    }

    if (response.status === 503) {
      return { success: false, message: "Target website could not be reached." }
    }

    if (!response.ok) {
      return { success: false, message: "Scan failed" }
    }
    const data = await response.json()
    return { success: true, result: data } as const
}