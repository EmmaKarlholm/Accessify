import {
  LayoutDashboard,
  CheckSquare,
  ShieldCheck,
  ClipboardCheck,
} from "lucide-react"
import { SidebarItem } from "@/components/ui/sidebar"

export const mySidebarItems = (siteId: string): SidebarItem[] => [
  {
    name: "Overview",
    href: `/accessibility-dashboard/${siteId}`,
    icon: LayoutDashboard,
    active: true,
  },
  {
    name: "Issue Review",
    href: `/accessibility-dashboard/${siteId}/issue-review`,
    icon: ClipboardCheck,
  },
  {
    name: "Manual Checks",
    href: `/accessibility-dashboard/${siteId}/manual-checks`,
    icon: ShieldCheck,
  },
  { name: "Placeholder 1", href: "#", icon: CheckSquare },
  { name: "Placeholder 2", href: "#", icon: CheckSquare },
]
