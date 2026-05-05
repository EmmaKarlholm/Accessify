import {
  LayoutDashboard,
  CheckSquare,
  ShieldCheck,
  ClipboardCheck,
} from "lucide-react"
import { SidebarItem } from "@/components/ui/sidebar"

export const mySidebarItems: SidebarItem[] = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard, active: true },
  {
    name: "Issue Review",
    href: "/dashboard/issue-review",
    icon: ClipboardCheck,
  },
  {
    name: "Manual Checks",
    href: "/dashboard/manual-checks",
    icon: ShieldCheck,
  },
  { name: "Placeholder 1", href: "#", icon: CheckSquare },
  { name: "Placeholder 2", href: "#", icon: CheckSquare },
]
