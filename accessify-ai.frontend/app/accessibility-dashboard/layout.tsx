import { ReactNode } from "react"
import MainHeader from "@/components/ui/main-header"
import MainFooter from "@/components/ui/main-footer"
import { Sidebar, SidebarItem } from "@/components/ui/sidebar"
import {
  LayoutDashboard,
  CheckSquare,
  ShieldCheck,
  ClipboardCheck,
} from "lucide-react"

const mySidebarItems: SidebarItem[] = [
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
  { name: "Placeholder", href: "#", icon: CheckSquare },
  { name: "Placeholder", href: "#", icon: CheckSquare },
]

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#8FBC8F] text-slate-900">
      <MainHeader />
      <div className="container mx-auto flex max-w-7xl flex-1 gap-6 px-4 py-8">
        <aside className="hidden h-fit w-70 shrink-0 self-center rounded-[2rem] bg-[#F3F6F3] p-6 shadow-sm md:block">
          <Sidebar items={mySidebarItems} userName="Username" />
        </aside>
        <main className="flex-1 overflow-y-auto rounded-[2rem] bg-[#F3F6F3] p-8 shadow-sm">
          {children}
        </main>
      </div>
      <MainFooter />
    </div>
  )
}
