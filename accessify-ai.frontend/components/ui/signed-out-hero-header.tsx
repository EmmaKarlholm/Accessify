//SIGNEDOUT HEADER
//this is more or less just a copy of the global header. im doing a seperate one like this to avoid having to
// match gradients since this one somewhat diffeers in size and style compared the actual global header.
//this also makes the root file more readable.

import Image from "next/image"
import Link from "next/link"
import { cookies } from "next/headers"
import { User } from "lucide-react"
import { Button } from "@/components/ui/button"

export default async function SignedOutHeroHeader() {
  const token = (await cookies()).get("accessify_auth")?.value
  return (
    <div className="w-full [background:radial-gradient(circle,var(--color-primary-tint-800)_14%,var(--color-primary-shade-200)_100%)]">
      <header className="flex h-24 w-full items-center justify-between px-4 sm:px-18">
        <Link href="/">
          <Image
            src="/images/brand/logo.png"
            alt="Accessify Logotype"
            width={206}
            height={50}
          />
        </Link>
        <div className="flex items-center gap-3">
          <Button
            asChild
            className="h-11 rounded-full bg-accent px-6 text-lg text-black"
          >
            <Link href="/login">Sign in</Link>
          </Button>
          <Button
            asChild
            className="hidden h-11 rounded-full bg-accent-shade-500 px-6 text-lg text-white sm:block"
          >
            <Link href="/login?mode=register" className="flex items-center justify-center pt-1.5">
              Create Account
            </Link>
          </Button>
        </div>
      </header>

      <div className="w-full px-6 py-10 sm:px-18">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-3 text-center sm:flex-row sm:items-center sm:justify-center sm:gap-4 sm:text-left">
          <Image
            src="/images/signedout_dashboard_header_frog.png"
            alt="Signed-out dashboard preview"
            width={320}
            height={240}
            className="hidden h-18 w-auto max-w-[150px] rounded-2xl object-contain sm:block sm:h-22 sm:max-w-[170px]"
            priority
          />
          <div className="max-w-xl">
            <p className="text-[#111] text-3xl font-extrabold tracking-tight sm:text-4xl">
              It's not easy being green.
              <br />
              Being compliant should be.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
