"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import RequestDeletionContainer from "@/components/auth/request-account-deletion-container"
import { UpdateUserInfoForm } from "@/app/profile/update-user-info"

type SettingsClientProps = {
  prefilledData: {
    username: string
    fullname: string
    email: string
  }
}

export default function SettingsClient({ prefilledData }: SettingsClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="mx-auto max-w-4xl p-8">
      <h1 className="mb-8 text-3xl font-bold text-slate-900">
        User Settings
      </h1>

      <div className="space-y-8">
        <UpdateUserInfoForm prefilledData={prefilledData} />

        <section className="rounded-xl border border-red-100 bg-red-50 p-6 shadow-sm">
          <h2 className="mb-2 text-xl font-semibold text-red-600">
            Danger Zone
          </h2>
          <p className="mb-6 text-slate-600">
            Permanently delete your account and all associated data. This action
            cannot be undone.
          </p>

          <Button
            variant="destructive"
            onClick={() => setIsModalOpen(true)}
          >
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