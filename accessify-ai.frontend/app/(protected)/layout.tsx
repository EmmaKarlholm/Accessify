import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "%s | Accessify",
}

export default async function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // Check user session is valid before navigating to a page
  const cookieName = "accessify_auth"
  const cookieStore = await cookies()
  const token = cookieStore.get(cookieName)?.value

  const baseUrl = process.env.PROXY_HTTPS

  const result = await fetch(`${baseUrl}/api/users/me`, {
    headers: {
      Cookie: `${cookieName}=${token}`,
    },
  })

  if (!result.ok || result.status === 401) {
    redirect("/auth/force-logout?reason=session-invalid")
  }

  return <main>{children}</main>
}
