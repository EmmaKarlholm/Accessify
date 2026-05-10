"use client"

import { Sidebar } from "@/components/ui/sidebar"
import {
  accessibilityDashboardSidebarItems,
  mainSidebarItems,
} from "@/lib/sidebar-items"
import { usePathname } from "next/navigation"

export function MobileSidebarNav({ userName }: { userName: string }) {
  const pathname = usePathname()
  const dashboardMatch = pathname.match(/\/accessibility-dashboard\/([^/]+)/)
  const siteId = dashboardMatch?.[1]

  const items = siteId
    ? accessibilityDashboardSidebarItems(siteId)
    : mainSidebarItems

  return <Sidebar items={items} userName={userName} />
}