import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export async function GET() {
  const cookieBackend = "accessify_auth"
  const cookieUser = "userData"

  const cookieStore = await cookies()

  cookieStore.delete(cookieBackend)
  cookieStore.delete(cookieUser)

  redirect("/login")
}
