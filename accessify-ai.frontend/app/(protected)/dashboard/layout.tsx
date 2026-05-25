import { ProfileSidebarNav } from "@/components/profile/profile-sidebar-nav"
import MainFooter from "@/components/ui/main-footer"
import MainHeader from "@/components/ui/main-header"
import { cookies } from "next/headers"
import { Metadata } from "next"
import { RealtimeProvider } from "@/services/realtime-context"

export const metadata: Metadata = {
  title: "%s | Accessify",
}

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
    <div className="flex min-h-screen flex-col">
      <MainHeader />

      <div className="flex flex-1 flex-col gap-4 p-4 md:flex-row md:gap-6 md:p-6">
        <aside className="hidden h-fit w-56 shrink-0 rounded-2xl bg-sidebar p-4 md:block">
          <ProfileSidebarNav userName={userName} />
        </aside>

        <main className="flex-1 rounded-2xl bg-brand-primary p-4 md:p-6">
          <RealtimeProvider>
            {children}
          </RealtimeProvider>
        </main>
      </div>

      <MainFooter />
    </div>
  )
}
