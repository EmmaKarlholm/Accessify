"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import RequestDeletionContainer from "@/components/auth/request-account-deletion-container"
import { UpdateUserInfoForm } from "@/components/profile/update-user-info"
import { Trash2, ArrowLeft } from "lucide-react"

type SettingsClientProps = {
  prefilledData: {
    username: string
    fullname: string
    email: string
  }
  memberSince?: string
}

export default function SettingsClient({
  prefilledData,
  memberSince,
}: SettingsClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="flex flex-col gap-4">
      <section className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
        <Link
          href="/dashboard"
          className="mb-4 flex w-fit items-center gap-1.5 text-sm font-medium text-slate-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          My Websites
        </Link>

        <div className="mb-2">
          <h1 className="text-2xl font-bold text-slate-900">
            Account Settings
          </h1>
          {memberSince && (
            <p className="mt-1 text-sm text-slate-500">
              Accessify User since {memberSince}
            </p>
          )}
        </div>
        <UpdateUserInfoForm prefilledData={prefilledData} />
      </section>

      <section
        id="danger"
        className="rounded-3xl bg-white p-6 shadow-sm md:p-8"
      >
        <div className="mb-5">
          <h2 className="text-2xl font-bold text-slate-900">
            Account Deletion
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Permanently delete your account and all associated data
          </p>
        </div>
        <div className="flex flex-col gap-4 rounded-2xl border border-[rgb(239,197,197)] bg-[rgb(253,244,244)] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-800">
              Delete my account
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              This action is irreversible and cannot be undone.
            </p>
          </div>
          <Button
            onClick={() => setIsModalOpen(true)}
            className="shrink-0 gap-2 rounded-full bg-[rgb(238,107,110)] font-semibold text-white hover:bg-[rgb(217,90,93)]"
          >
            <Trash2 className="h-4 w-4" />
            Request Deletion
          </Button>
        </div>
      </section>

      <RequestDeletionContainer
        isOpen={isModalOpen}
        setIsOpen={setIsModalOpen}
      />
    </div>
  )
}
