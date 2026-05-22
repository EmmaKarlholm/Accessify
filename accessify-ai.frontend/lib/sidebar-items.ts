import { SignOutAction } from "@/app/actions/sign-out"
import { SidebarItem } from "@/components/ui/sidebar"
import {
  FileSpreadsheet,
  AppWindow,
  PieChart,
  SettingsIcon,
  CircleX,
  LogOut,
  Settings,
} from "lucide-react"

export const accessibilityDashboardSidebarItems = (
  siteId: string
): SidebarItem[] => [
  {
    name: "My Websites",
    href: "/dashboard",
    icon: AppWindow,
  },
  {
    name: "Scan Overview",
    href: `/accessibility-dashboard/${siteId}`,
    icon: PieChart,
  },
  {
    name: "Issue Review",
    href: `/accessibility-dashboard/${siteId}/issue-review?tab=all-issues`,
    icon: FileSpreadsheet,
    children: [
      {
        name: "All Issues",
        href: `/accessibility-dashboard/${siteId}/issue-review?tab=all-issues`,
      },
      {
        name: "Issues by Page",
        href: `/accessibility-dashboard/${siteId}/issue-review?tab=issues-by-page`,
      },
    ],
  },
]

export const mainSidebarItems: SidebarItem[] = [
  {
    name: "My Websites",
    href: "/dashboard",
    icon: AppWindow,
  },
  {
    name: "Profile",
    href: "/profile",
    icon: SettingsIcon,
    children: [
      {
        name: "Account Settings",
        href: "/profile",
        icon: Settings,
      },
      {
        name: "Account Deletion",
        href: "/profile/deletion",
        icon: CircleX,
      },
    ],
  },
  {
    name: "Sign out",
    action: SignOutAction,
    icon: LogOut,
  },
]
