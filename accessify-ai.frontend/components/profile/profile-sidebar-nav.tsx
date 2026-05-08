"use client"

import { usePathname } from "next/navigation"
import { Sidebar } from "@/components/ui/sidebar"
import { Settings, MonitorCheck, UserRound, CircleX, LogOut } from "lucide-react"

export function ProfileSidebarNav({ userName }: { userName: string }) {
  const pathname = usePathname()

  const sidebarItems = [
    {
      name: "My Websites",
      href: "/dashboard",
      icon: MonitorCheck,
      active: false,
    },
    {
      name: "Profile",
      href: "/profile",
      icon: UserRound,
      active: pathname.startsWith("/profile"),
      children: [
        {
          name: "Account Settings",
          href: "/profile",
          icon: Settings,
          active: pathname === "/profile",
        },
        {
          name: "Account Deletion",
          href: "/profile/deletion",
          icon: CircleX,
          active: pathname === "/profile/deletion",
        },
      ],
    },
    {
      name: "Sign out", // TODO: Make this actually sign out
      href: "/",
      icon: LogOut,
    },
  ]

  return <Sidebar items={sidebarItems} userName={userName} />
}
