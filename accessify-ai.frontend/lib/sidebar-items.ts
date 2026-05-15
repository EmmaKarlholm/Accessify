import { SignOutAction } from "@/app/actions/sign-out"
import { SidebarItem } from "@/components/ui/sidebar"
import {
  CircleX,
  ClipboardCheck,
  LayoutDashboard,
  LogOut,
  MonitorCheck,
  Settings,
  UserRound,
} from "lucide-react"

export const accessibilityDashboardSidebarItems = (
  siteId: string
): SidebarItem[] => [
  {
    name: "Overview",
    href: `/accessibility-dashboard/${siteId}`,
    icon: LayoutDashboard,
  },
  {
    name: "Issue Review",
    href: `/accessibility-dashboard/${siteId}/issue-review`,
    icon: ClipboardCheck,
  },
]

export const mainSidebarItems: SidebarItem[] = [
  {
    name: "My Websites",
    href: "/dashboard",
    icon: MonitorCheck,
  },
  {
    name: "Profile",
    href: "/profile",
    icon: UserRound,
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
