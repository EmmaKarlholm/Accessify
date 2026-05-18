import { ReactNode } from "react"
import MainHeader from "@/components/ui/main-header"
import MainFooter from "@/components/ui/main-footer"
import { cookies } from "next/headers"
import { DashboardSidebar } from "@/components/ui/accessibility-dashboard-sidebar"
import { RealtimeProvider } from "@/services/realtime-context"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Accessibility Dashboard",
}

export default async function DashboardLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ siteId: string }>
}) {
  const { siteId } = await params

  const cookieStore = await cookies()
  let userName = "Guest"
  try {
    const raw = cookieStore.get("userData")?.value
    if (raw) userName = JSON.parse(decodeURIComponent(raw))?.username || "Guest"
  } catch {}

  return (
    <RealtimeProvider>
      <div className="flex min-h-screen flex-col bg-gradient-radiant">
        <MainHeader />
        <div className="container mx-auto flex max-w-7xl flex-1 gap-6 px-4 py-6 md:gap-8 md:py-8">
          <aside className="w-280px hidden h-fit shrink-0 self-start rounded-[2rem] bg-bg-white p-6 shadow-sm md:block">
            <DashboardSidebar siteId={siteId} userName={userName} />
          </aside>
          <main className="h-150 w-full flex-1 overflow-y-auto md:rounded-[2rem] md:bg-white md:p-8 md:shadow-sm">
            {children}
          </main>
        </div>
        <MainFooter />
      </div>
    </RealtimeProvider>
  )
}
