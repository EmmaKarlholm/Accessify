"use server";

import { cookies } from "next/headers"
import type { GetWebsitesResponse } from "@/lib/api/generated/models"

export async function fetchWebsites(): Promise<GetWebsitesResponse[]> {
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

  let response: Response
  try {
    response = await fetch(`${proxyUrl}/api/websites`, {
      method: "GET",
      headers: {
        Cookie: userCookies,
      },
    })
  } catch {
    console.log("Failed to connect to the server.")
    throw new Error("Internal Server Error")
  }

  if (!response.ok) {
    console.log("Failed to fetch websites:", response.status, response.statusText)
    throw new Error("Failed to fetch websites")
  }

  return (await response.json()) as GetWebsitesResponse[]
}