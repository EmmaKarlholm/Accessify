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
            body: JSON.stringify({ userWebsiteId: siteId })
        })
    } catch (error) {
        console.log("Fetch threw:", error)
        return { success: false, message: "Request failed" }
    }

    if (response.status === 202) {
        console.log("scan started")
        return { success: true, message: "Scan job started"}
    }

    if (!response.ok) {
        console.log("epic fail")
        return { success: false, message: "Scan failed" }
    }
    console.log("fetched scan")
    const data = await response.json()
    return { success: true, result: data } as const
}