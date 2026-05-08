"use client"

import Link from "next/link"
import { AccountDeletionForm } from "@/components/profile/account-deletion-form"
import { UpdateUserInfoForm } from "@/components/profile/update-user-info"
import { ArrowLeft } from "lucide-react"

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
  if (pageState === "deletePage") {
    return (
      <section className="rounded-[20px] bg-white p-6 shadow-sm">
        <section className="rounded-[20px] bg-[#EFF6EF] p-6 md:p-8">
          <div className="mb-2">
            <h1 className="text-2xl font-bold text-slate-900">
              Account Deletion
            </h1>
            <AccountDeletionForm email={prefilledData.email} />
          </div>
        </section>
      </section>
    )
  }

  return (
    <div className="rounded-[20px] bg-white p-6 shadow-sm">
      <Link
        href="/dashboard"
        className="mb-4 flex w-fit items-center gap-1.5 text-sm font-medium text-slate-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        My Websites
      </Link>

      <section className="rounded-[20px] bg-[#EFF6EF] p-6 md:p-8">
        <div className="mb-2">
          <h1 className="text-2xl font-bold text-slate-900">
            Account Settings
          </h1>
          {memberSince && (
            <p className="mt-2 text-sm text-slate-900">
              Accessify User since {memberSince}
            </p>
          )}
        </div>
        <div className="mt-8">
          <UpdateUserInfoForm prefilledData={prefilledData} />
        </div>
      </section>
    </div>
  )
}
