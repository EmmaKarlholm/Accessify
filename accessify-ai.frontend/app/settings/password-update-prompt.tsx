"use client"

import { useSearchParams } from "next/navigation"

export function PasswordUpdatePrompt() {
  const searchParams = useSearchParams()
  const shouldPromptPasswordUpdate =
    searchParams.get("prompt") === "password-update"

  if (!shouldPromptPasswordUpdate) {
    return null
  }

  return (
    <section className="rounded-xl border border-amber-200 bg-amber-50 p-6 shadow-sm">
      <h2 className="mb-2 text-xl font-semibold text-amber-900">
        Update your password
      </h2>
      <p className="text-amber-950/80">
        You indicated this deletion request was not yours. Update your password
        now to protect your account.
      </p>
    </section>
  )
}
