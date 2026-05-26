import Image from "next/image"
import Link from "next/link"
import { cookies } from "next/headers"
import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet"
import { MobileSidebarNav } from "@/components/ui/sidebar-mobile-nav"
import { HeaderAuthButtons } from "../auth/header-auth-buttons"
import { UserDropdown } from "./user-dropdown"
import DarkmodeToggleButton from "./darkmode-toggle-button"

export default async function MainHeader() {
  const cookieStore = await cookies()
  const token = cookieStore.get("accessify_auth")?.value
  const isLoggedIn = Boolean(token)

  let userName = "Guest"
  let userEmail = "example@example.com"
  try {
    const raw = cookieStore.get("userData")?.value
    if (raw) {
      const userData = JSON.parse(decodeURIComponent(raw))
      userName = userData?.username || "Guest"
      userEmail = userData?.email || "example@example.com"
    }
  } catch {}

  return (
    <header className="flex h-24 w-full items-center justify-between bg-gradient-hero-radiant px-4 sm:px-18">
      <Link className="flex items-center justify-center gap-3" href="/">
        <Image
          src="/images/loading/frog.png"
          alt="Accessify Logotype"
          width={65}
          height={60}
        />
        <p className="text-2xl font-bold">Accessify</p>
      </Link>
      <div className="flex items-center gap-3">
        {isLoggedIn ? (
          <UserDropdown userName={userName} email={userEmail} />
        ) : (
          <div className="flex items-center gap-3">
            <HeaderAuthButtons />
          </div>
        )}
        <DarkmodeToggleButton />
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[85%] border-none bg-ui-white px-6 pt-12"
          >
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <MobileSidebarNav userName={userName} />
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
