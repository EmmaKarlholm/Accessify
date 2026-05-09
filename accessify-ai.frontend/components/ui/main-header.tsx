import Image from "next/image"
import Link from "next/link"
import { cookies } from "next/headers"
import { User, Menu, MonitorCheck, UserRound, LogOut } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet"
import { MobileSidebarNav } from "@/components/ui/sidebar-mobile-nav"
import { HeaderAuthButtons } from "../auth/header-auth-buttons"

// const sidebarItems = [
//   {
//     name: "My Websites",
//     href: "/dashboard",
//     icon: MonitorCheck,
//     active: true,
//   },
//   { name: "Profile", href: "/profile", icon: UserRound },
//   { name: "Sign out", href: "/", icon: LogOut }, //TODO: MAKE THIS ACTUALLY SIGN OUT USER
// ]

export default async function MainHeader() {
  const cookieStore = await cookies()
  const token = cookieStore.get("accessify_auth")?.value
  const isLoggedIn = Boolean(token)

  let userName = "Guest"
  try {
    const raw = cookieStore.get("userData")?.value
    if (raw) userName = JSON.parse(decodeURIComponent(raw))?.username || "Guest"
  } catch {}

  return (
    <header className="flex h-24 w-full items-center justify-between px-4 [background:radial-gradient(circle,var(--color-primary-tint-800)_14%,var(--color-primary-shade-200)_100%)] sm:px-18">
      <Link href="/">
        <Image
          src="/images/brand/logo.png"
          alt="Accessify Logotype"
          width={206}
          height={50}
        />
      </Link>
      <div className="flex items-center gap-3">
        {isLoggedIn ? (
          // TODO: Implement user profile dropdown when image is clicked
          <User
            className="rounded-4xl border-4 border-accent-base text-accent-base"
            width={50}
            height={50}
          />
        ) : (
          <div className="flex items-center gap-3">
            <HeaderAuthButtons />
          </div>
        )}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-6 w-6 text-slate-800" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[85%] border-none bg-[#F3F6F3] px-6 pt-12"
          >
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <MobileSidebarNav userName={userName} />
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
