"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import RequestDeletionContainer from "@/components/auth/request-account-deletion-container"
import { AccountDeletionForm } from "@/components/profile/account-deletion-form"
import { UpdateUserInfoForm } from "@/components/profile/update-user-info"
import { Trash2, ArrowLeft } from "lucide-react"

type PageState = "settingsPage" | "deletePage"

type SettingsClientProps = {
  prefilledData: {
    username: string
    fullname: string
    email: string
  }
  memberSince?: string
  pageState: PageState
}

export default function SettingsClient({
  prefilledData,
  memberSince = "GET THIS FROM BACKEND", // TODO: hook this up from backend, or just remove the default value to hide it from the site
  pageState,
}: SettingsClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  if (pageState === "deletePage") {
    return (
      <section className="rounded-3xl bg-[rgb(243,246,243)] p-6 shadow-sm md:p-8">


        <AccountDeletionForm email={prefilledData.email} />
      </section>
    )
  }

  return (
    <section className="rounded-3xl bg-[rgb(243,246,243)] p-6 shadow-sm md:p-8">
      <Link
        href="/dashboard"
        className="mb-4 flex w-fit items-center gap-1.5 text-sm font-medium text-slate-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        My Websites
      </Link>

      <div className="mb-2">
        <h1 className="text-2xl font-bold text-slate-900">Account Settings</h1>
        {memberSince && (
          <p className="mt-1 text-sm text-slate-500">
            Accessify User since {memberSince}
          </p>
        )}
      </div>

      <UpdateUserInfoForm prefilledData={prefilledData} />
    </section>
  )
}
