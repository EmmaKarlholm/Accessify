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
    <header className="flex h-18 w-full items-center justify-between bg-gradient-hero-radiant px-4 py-4 sm:px-16">
      <a
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-brand-primary focus:px-4 focus:py-2 focus:font-bold focus:text-foreground"
        href="#main-content"
      >
        Skip to main content
      </a>
      <Link
          className="flex items-center justify-center gap-0 md:gap-2"
          href="/"
        >
        <Image
          src="/images/loading/frog.png"
          alt="Accessify Logotype"
          width={55}
          height={50}
        />
        <p className="text-2xl font-bold">Accessify</p>
      </Link>
      <div className="flex items-center gap-0.5 md:gap-2.75">
        {isLoggedIn ? (
          <UserDropdown userName={userName} email={userEmail} />
        ) : (
        <div className="flex items-center gap-0.5 md:gap-2.75">
            <HeaderAuthButtons />
          </div>
        )}
        <div className="hidden md:block">
          <DarkmodeToggleButton />
        </div>
        {isLoggedIn && (
          <Sheet>
            <SheetTrigger asChild>
              <Button
                aria-label="Open navigation menu"
                variant="ghost"
                size="icon"
                className="md:hidden"
              >
                <Menu width={10} height={14} />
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
        )}
      </div>
    </header>
  )
}
