"use server"

import { cookies } from "next/headers"
import { LoginUserResult } from "@/lib/api/generated/models"
import setCookieParser from "set-cookie-parser"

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

  const loginUserResult: LoginUserResult = await result.json()

  if (!result.ok) {
    return { success: false, errors: loginUserResult.signInResult }
  }

  const rawCookies = result.headers.getSetCookie()

  const parsedCookies = setCookieParser.parse(rawCookies)

  // Set cookies returned by backend
  const cookieStore = await cookies()
  parsedCookies.forEach((c) => {
    cookieStore.set({
      name: c.name,
      value: c.value,
      httpOnly: c.httpOnly,
      secure: c.secure,
      maxAge: c.maxAge,
      path: c.path,
      expires: c.expires,
      sameSite: c.sameSite as CookieSameSite,
    })
  })

  // add user data as a cookie so frontend has easier time reading it
  cookieStore.set("userData", JSON.stringify(loginUserResult.userResponse), {
    path: "/",
  })

  return { success: true }
}
