import { redirect } from "next/navigation"

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ token: string; userId: string }>
}) {
  const { token, userId } = await searchParams
  redirect(
    `/?token=${encodeURIComponent(token)}&userId=${encodeURIComponent(userId)}`
  )
}
