"use client"

import { Sidebar } from "@/components/ui/sidebar"
import { mainSidebarItems } from "@/lib/sidebar-items"

export function ProfileSidebarNav({ userName }: { userName: string }) {
  return <Sidebar items={mainSidebarItems} userName={userName} />
}
