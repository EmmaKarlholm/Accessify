import Image from "next/image"
import Link from "next/link"
import { cookies } from "next/headers"
import { Button } from "@/components/ui/button"
import { CircleUserRoundIcon } from "../icons/lucide-circle-user-round"

export default async function MainHeader() {
  const token = (await cookies()).get("accessify_auth")?.value
  const isLoggedIn = Boolean(token)

  return (
    <header className="flex h-24 w-full items-center justify-between px-18 [background:radial-gradient(circle,#FBFFF6_14%,#B8C2AF_100%)]">
      <Image
        src="/images/brand/logo.png"
        alt="Accessify Logotype"
        width={206}
        height={50}
      />

      {isLoggedIn ? (
        // TODO: Implement user profile dropdown when image is clicked
        <CircleUserRoundIcon
          className="text-[#56A559]"
          width={50}
          height={50}
        />
      ) : (
        <div className="flex items-center gap-3">
          <Button asChild variant="outline">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/login">Create account</Link>
          </Button>
        </div>
      )}
    </header>
  )
}