"use server"

import { cookies } from "next/headers"
import { IdentityError, UserResponse } from "@/lib/api/generated/models"
import setCookieParser, { Cookie } from "set-cookie-parser"

// Function to set user data and backend cookies based on a response
async function setCookiesFromResponse(result: Response) {
  const rawCookies = result.headers.getSetCookie()
  const loginUserResult: UserResponse = await result.json()
  const parsedCookies = setCookieParser.parse(rawCookies, {
    decodeValues: false,
  })

  // Set cookies returned by backend
  const cookieStore = await cookies()
  parsedCookies.forEach((c: Cookie) => {
    cookieStore.set({
      name: c.name,
      value: c.value,
      httpOnly: c.httpOnly,
      secure: c.secure,
      maxAge: c.maxAge,
      path: c.path,
      expires: c.expires,
      sameSite: (c.sameSite?.toLowerCase() || "lax") as CookieSameSite,
    })
  })

  // add user data as a cookie so frontend has easier time reading it
  cookieStore.set("userData", JSON.stringify(loginUserResult), {
    path: "/",
  })
}

export async function setUserCookieFromUpdateResponse(result: Response) {
  const cookieStore = await cookies()
  const body = await result.json()

  if (body.userResponse) {
    cookieStore.set("userData", JSON.stringify(body.userResponse), {
      path: "/",
    })
  }
}

export async function loginAction(formData: {
  username: string
  password: string
}) {
  // Attempt to log in
  const baseUrl = process.env.PROXY_HTTPS

  const result = await fetch(`${baseUrl}/api/users/login`, {
    method: "POST",
    body: JSON.stringify(formData),
    headers: { "Content-Type": "application/json" },
  })

  if (!result.ok) {
    return { success: false }
  }

  await setCookiesFromResponse(result)

  return { success: true }
}

export async function registrationAction(formData: {
  username: string
  name: string
  email: string
  password: string
}) {
  // Attempt to register
  const baseUrl = process.env.PROXY_HTTPS

  const headers: Headers = new Headers()
  headers.set("Content-Type", "application/json")

  const result = await fetch(`${baseUrl}/api/users`, {
    method: "POST",
    headers: headers,
    body: JSON.stringify(formData),
  })

  if (result.status === 409) {
    const identityErrors: IdentityError[] = await result.json()

    return { success: false, identityErrors }
  }

  if (!result.ok) {
    return { success: false }
  }

  await setCookiesFromResponse(result)

  return { success: true }
}

export async function requestDeletionAction(formData: { password: string }) {
  const baseUrl = process.env.PROXY_HTTPS

  const cookieStore = await cookies()
  const cookieHeader = cookieStore
    .getAll()
    .map(c => `${c.name}=${c.value}`)
    .join("; ")

  const headers: Headers = new Headers()
  headers.set("Content-Type", "application/json")

  if (cookieHeader) {
    headers.set("Cookie", cookieHeader)
  }

  try {
    const result = await fetch(`${baseUrl}/api/users/request-user-deletion`, {
      method: "POST",
      headers: headers,
      body: JSON.stringify(formData),
    })

    const responseMessage = await result.text()

    if (result.status === 401) {
      return { success: false, message: "Unauthorized. Please log in again." }
    }

    if (result.status === 400) {
      return {
        success: false,
        message:
          responseMessage || "Account deletion request could not be processed.",
      }
    }

    if (!result.ok) {
      return {
        success: false,
        message: responseMessage || "An unexpected error occurred.",
      }
    }

    return { success: true, message: responseMessage }
  } catch (error) {
    console.error("Account deletion request failed:", error)
    return { success: false, message: "Server connection failed." }
  }
}
