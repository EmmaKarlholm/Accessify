import SettingsClient from "@/components/profile/settings-client"
import { cookies } from "next/headers"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "User settings | Accessify",
}

export default async function DeletionPage() {
  const cookieStore = await cookies()
  let email = ""
  try {
    const raw = cookieStore.get("userData")?.value
    if (raw) email = JSON.parse(decodeURIComponent(raw))?.email || ""
  } catch {}

  return (
    <main id="main-content">
      <SettingsClient
        prefilledData={{ username: "", fullname: "", email }}
        pageState="deletePage"
      />
    </main>
  )
}
