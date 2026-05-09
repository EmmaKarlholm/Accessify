import MainFooter from "@/components/ui/main-footer"
import MainHeader from "@/components/ui/main-header"
import { Sidebar } from "@/components/ui/sidebar"
import { LogOut, MonitorCheck, UserRound } from "lucide-react"
import { cookies } from "next/headers"

const sidebarItems = [
  {
    name: "My Websites",
    href: "/dashboard",
    icon: MonitorCheck,
    active: true,
  },
  { name: "Profile", href: "/profile", icon: UserRound },
  { name: "Sign out", href: "/", icon: LogOut }, //TODO: MAKE THIS ACTUALLY SIGN OUT USER
]

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = await cookies()
  let userName = "Guest"
  try {
    const raw = cookieStore.get("userData")?.value
    if (raw) userName = JSON.parse(decodeURIComponent(raw))?.username || "Guest"
  } catch {}

  return (
    <div className="flex min-h-screen flex-col bg-accent-tint-200">
      <MainHeader />

      <div className="flex flex-1 flex-col gap-4 p-4 md:flex-row md:gap-6 md:p-6">
        <aside className="hidden h-fit w-56 shrink-0 rounded-2xl bg-white p-4 md:block">
          <Sidebar items={sidebarItems} userName={userName} />
        </aside>

        <main className="flex-1 rounded-2xl bg-amber-50 p-4 md:p-6">
          {children}
        </main>
      </div>

      <MainFooter />
    </div>
  )
}
