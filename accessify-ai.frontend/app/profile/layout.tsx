import MainFooter from "@/components/ui/main-footer"
import MainHeader from "@/components/ui/main-header"
import { ProfileSidebarNav } from "@/components/profile/profile-sidebar-nav"
import { cookies } from "next/headers"

export default async function ProfileLayout({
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
    <div
      className="flex min-h-screen flex-col"
      style={{
        background: "linear-gradient(180deg, #8BAE6B 2.41%, #CBFBB5 100%)",
      }}
    >
      <MainHeader />
      <div className="flex flex-1 flex-col gap-4 p-4 md:flex-row md:gap-6 md:p-6">
        <aside className="hidden h-fit w-56 shrink-0 rounded-2xl bg-white p-4 md:block">
          <ProfileSidebarNav userName={userName} />
        </aside>
        <main className="flex-1">{children}</main>
      </div>
      <MainFooter />
    </div>
  )
}
