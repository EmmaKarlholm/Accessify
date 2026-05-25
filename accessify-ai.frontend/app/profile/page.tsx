import SettingsClient from "@/components/profile/settings-client"
import { cookies } from "next/headers"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "User settings",
}

export default async function SettingsPage() {
  const cookieStore = await cookies()
  const userDataCookie = cookieStore.get("userData")

  const prefilledData = { username: "", fullname: "", email: "" }
  let memberSince: string | undefined

  if (userDataCookie) {
    try {
      const parsedData = JSON.parse(decodeURIComponent(userDataCookie.value))
      prefilledData.username = parsedData.username ?? ""
      prefilledData.fullname = parsedData.fullname ?? ""
      prefilledData.email = parsedData.email ?? ""

      // TODO: "Member since" is not tracked in our database and thus cannot be displayed
    } catch (e) {
      console.error("userData cookie invalid", e)
    }
  }

  return (
    <main id="main-content">
      <SettingsClient
        prefilledData={prefilledData}
        memberSince={memberSince}
        pageState="settingsPage"
      />
    </main>
  )
}
