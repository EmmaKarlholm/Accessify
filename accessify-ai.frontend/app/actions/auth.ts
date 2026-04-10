"use server"
<<<<<<< HEAD

import { cookies } from "next/headers"
import { LoginUserResult } from "@/lib/api/generated/models"
import { success } from "zod"

export async function loginAction(formData: any) {
  const result = await fetch("/api/users/login", {
    method: "POST",
    body: JSON.stringify(formData),
    headers: { "Content-Type": "application/json" },
  })

  const loginUserResult: LoginUserResult = await result.json()

  if (result.status === 409) {
    return { success: false, errors: loginUserResult. }
  }

  if (!result.ok) {
    return { success: false, errors: [] }
  }
}
=======
>>>>>>> 3b3ab98 (added auth file)
