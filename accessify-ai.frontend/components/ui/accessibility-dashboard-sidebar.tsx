"use client"

import { Sidebar } from "./sidebar";
import { accessibilityDashboardSidebarItems } from "@/lib/sidebar-items";

export function DashboardSidebar({ siteId, userName }:  {
    siteId: string,
    userName: string,
}) {
    return <Sidebar items={accessibilityDashboardSidebarItems(siteId)} userName={userName} />
}