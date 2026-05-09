"use client"

import { usePathname } from "next/navigation"
import { Sidebar } from "@/components/ui/sidebar"
import { MonitorCheck, UserRound, LogOut, Settings, CircleX } from "lucide-react"

export function MobileSidebarNav({ userName }: { userName: string }) {
  const pathname = usePathname()

  const sidebarItems = [
    {
      name:   "My Websites",
      href:   "/dashboard",
      icon:   MonitorCheck,
      active: pathname.startsWith("/dashboard"),
    },
    {
      name:   "Profile",
      href:   "/profile",
      icon:   UserRound,
      active: pathname.startsWith("/profile"),
      children: [
        {
          name:   "Account Settings",
          href:   "/profile",
          icon:   Settings,
          active: pathname === "/profile",
        },
        {
          name:   "Account Deletion",
          href:   "/profile/deletion",
          icon:   CircleX,
          active: pathname === "/profile/deletion",
        },
      ],
    },
    {
      name: "Sign out",
      href: "/",
      icon: LogOut,
    },
  ]

  return <Sidebar items={sidebarItems} userName={userName} />
}