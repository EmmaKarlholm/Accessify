"use client"

import { UserIcon, AppWindow, User2 } from "lucide-react"
import Link from "next/link"
import { Button } from "./button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SignOutAction } from "@/app/actions/sign-out"
import DarkmodeToggleButton from "./darkmode-toggle-button"

export function UserDropdown({
  userName,
  email,
}: {
  userName: string
  email: string
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <UserIcon
          className="rounded-4xl bg-ui-moss-green p-2.5 text-text-dark dark:bg-[#bcd4a6]"
          width={40}
          height={40}
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-56 rounded-3xl border-none bg-bg-white p-0 shadow-lg dark:bg-brand-primary"
      >
        <div className="rounded-t-3xl bg-brand-primary px-6 py-4 dark:bg-bg-white">
          <p className="text-[21px] font-bold">Hello, {userName}</p>
          <p className="text-sm">{email}</p>
        </div>

        <div className="py-2">
          <Link
            href="/dashboard"
            className="flex items-center gap-4 px-6 py-3 text-base transition-colors hover:font-semibold"
          >
            <AppWindow width={24} height={24} />
            My Websites
          </Link>
          <Link
            href="/profile"
            className="flex items-center gap-4 px-6 py-3 text-base transition-colors hover:font-semibold"
          >
            <User2 width={24} height={24} />
            Profile
          </Link>
        </div>

        <div className="flex items-center justify-between px-6 py-3 md:hidden">
          <span className="text-base font-normal">Darkmode</span>
          <DarkmodeToggleButton />
        </div>

        <div className="px-6 pt-3 pb-4">
          <Button
            onClick={() => SignOutAction()}
            className="h-10 w-full rounded-full bg-ui-moss-green text-[17px] text-text-dark transition-opacity hover:bg-btn-primary-hover active:bg-btn-primary-pressed"
          >
            Sign out
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}