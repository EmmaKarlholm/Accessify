import Image from "next/image"
import Link from "next/link"
import { cookies } from "next/headers"
import { Button } from "@/components/ui/button"
import { User } from "lucide-react"

export default async function MainHeader() {
  const token = (await cookies()).get("accessify_auth")?.value
  const isLoggedIn = Boolean(token)

  return (
    <header className="flex h-24 w-full items-center justify-between px-4 [background:radial-gradient(circle,var(--color-primary-tint-800)_14%,var(--color-primary-shade-200)_100%)] sm:px-18">
      <Link href="/">
        <Image
          src="/images/brand/logo.png"
          alt="Accessify Logotype"
          width={206}
          height={50}
        />
      </Link>

      {isLoggedIn ? (
        // TODO: Implement user profile dropdown when image is clicked
        <User
          className="rounded-4xl border-4 border-accent-base text-accent-base"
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