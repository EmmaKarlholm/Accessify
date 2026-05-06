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
import { Sidebar } from "@/components/ui/sidebar"

const sidebarItems = [
  {
    name: "My Websites",
    href: "/dashboard",
    icon: MonitorCheck,
    active: true,
  },
  { name: "Profile", href: "/profile", icon: UserRound },
  { name: "Sign out", href: "/", icon: LogOut }, //TODO: MAKE THIS ACTUALLY SIGN OUT USER
]

export default async function MainHeader() {
  const token = (await cookies()).get("accessify_auth")?.value
  const isLoggedIn = Boolean(token)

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
            <Button
              asChild
              className="h-11 rounded-full bg-accent px-6 text-lg text-black"
            >
              <Link href="/login">Sign in</Link>
            </Button>
            <Button
              asChild
              className="h-11 rounded-full bg-accent-shade-500 px-6 text-lg text-white"
            >
              <Link href="/login?mode=register">Create Account</Link>
            </Button>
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
            <Sidebar items={sidebarItems} userName="Guest" />
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
