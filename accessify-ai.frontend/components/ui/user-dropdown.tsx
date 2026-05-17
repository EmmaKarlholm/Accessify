"use client"

import { useState } from "react"
import { UserIcon } from "lucide-react"
import Link from "next/link"
import { Button } from "./button"
import { SignOutAction } from "@/app/actions/sign-out"

export function UserDropdown({
  userName,
  email,
}: {
  userName: string
  email: string
}) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative" onMouseLeave={() => setOpen(false)}>
      <UserIcon
        onMouseEnter={() => setOpen(true)}
        className="rounded-4xl bg-ui-moss-green p-2 text-text-dark"
        width={40}
        height={40}
      />

      {open && (
        <div
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
          className="-primary absolute top-full right-0 z-50 w-56 overflow-hidden rounded-2xl border border-border bg-ui-white shadow-lg"
        >
          <div className="bg-brand-primary px-4 py-3">
            <p className="text-sm font-semibold">Hello, {userName}</p>
            <p className="text-text-muted text-xs">{email}</p>
          </div>

          <div className="py-1">
            <Link
              href="/dashboard"
              className="flex items-center gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-muted"
            >
              My Websites
            </Link>
            <Link
              href="/profile"
              className="flex items-center gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-muted"
            >
              Profile
            </Link>
          </div>

          <div className="px-3 pt-1 pb-3">
            <Button
              onClick={() => SignOutAction()}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-full bg-ui-moss-green px-6 transition-opacity hover:bg-btn-primary-hover hover:opacity-90 active:bg-btn-primary-pressed"
            >
              Sign Out
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}