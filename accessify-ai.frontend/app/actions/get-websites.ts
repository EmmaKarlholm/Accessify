"use server"

import { cookies } from "next/headers"
import { GetUserWebsiteSummaryResponse } from "@/lib/api/generated/models/getUserWebsiteSummaryResponse"

export async function fetchWebsites(): Promise<
  GetUserWebsiteSummaryResponse[]
> {
  const proxyUrl = process.env.PROXY_HTTPS
  if (!proxyUrl) {
    throw new Error("PROXY_HTTPS is not set")
  }

  const cookieStore = await cookies()
  const userCookies = cookieStore
    .getAll()
    .map(c => `${c.name}=${c.value}`)
    .join("; ")

  let response: Response
  try {
    response = await fetch(`${proxyUrl}/api/websites/summary`, {
      method: "GET",
      headers: {
        Cookie: userCookies,
      },
    })
  } catch {
    throw new Error("Could not connect to the server")
  }

  if (!response.ok) {
    throw new Error(await response.text())
  }

  return (await response.json()) as GetUserWebsiteSummaryResponse[]
}
