import SettingsClient from "@/components/profile/settings-client"
import { cookies } from "next/headers"

export default async function DeletionPage() {
  const cookieStore = await cookies()
  let email = ""
  try {
    const raw = cookieStore.get("userData")?.value
    if (raw) email = JSON.parse(decodeURIComponent(raw))?.email || ""
  } catch {}

  return (
    <SettingsClient
      prefilledData={{ username: "", fullname: "", email }}
      pageState="deletePage"
    />
  )
}
