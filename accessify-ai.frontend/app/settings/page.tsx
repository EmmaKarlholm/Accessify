"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import RequestDeletionContainer from "@/components/auth/request-account-deletion-container"

export default function SettingsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const searchParams = useSearchParams()
  const shouldPromptPasswordUpdate =
    searchParams.get("prompt") === "password-update"

  return (
    <div className="mx-auto max-w-4xl p-8">
      <h1 className="mb-8 text-3xl font-bold text-slate-900">User Settings</h1>

      <div className="space-y-8">
        {shouldPromptPasswordUpdate && (
          <section className="rounded-xl border border-amber-200 bg-amber-50 p-6 shadow-sm">
            <h2 className="mb-2 text-xl font-semibold text-amber-900">
              Update your password
            </h2>
            <p className="text-amber-950/80">
              You indicated this deletion request was not yours. Update your
              password now to protect your account.
            </p>
          </section>
        )}

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold">Profile Information</h2>
          <p className="mb-4 text-slate-500">
            Update your account details here.
          </p>
          <Button variant="outline">Edit Profile</Button>
        </section>

        <section className="rounded-xl border border-red-100 bg-red-50 p-6 shadow-sm">
          <h2 className="mb-2 text-xl font-semibold text-red-600">
            Danger Zone
          </h2>
          <p className="mb-6 text-slate-600">
            Permanently delete your account and all associated data. This action
            cannot be undone.
          </p>

          <Button variant="destructive" onClick={() => setIsModalOpen(true)}>
            Request Account Deletion
          </Button>
        </section>
      </div>

      <RequestDeletionContainer
        isOpen={isModalOpen}
        setIsOpen={setIsModalOpen}
      />
    </div>
  )
}
