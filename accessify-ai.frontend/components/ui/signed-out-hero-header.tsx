//SIGNEDOUT HEADER
//this is more or less just a copy of the global header. im doing a seperate one like this to avoid having to
// match gradients since this one somewhat diffeers in size and style compared the actual global header.
//this also makes the root file more readable.
import Image from "next/image"
import Link from "next/link"
import { HeaderAuthButtons } from "../auth/header-auth-buttons"
import DarkmodeToggleButton from "./darkmode-toggle-button"

export default async function SignedOutHeroHeader() {
  return (
    <div className="w-full bg-gradient-hero-radiant">
      <header className="flex h-24 w-full items-center justify-between px-2 py-2 md:px-16 md:py-4">
        <Link
          className="flex items-center justify-center gap-0 md:gap-2"
          href="/"
        >
          <Image
            src="/images/loading/frog.png"
            alt="Accessify Logotype"
            width={55}
            height={50}
          />
          <p className="text-2xl font-bold">Accessify</p>
        </Link>
        <div className="flex items-center gap-0.5 md:gap-2.75">
          <HeaderAuthButtons />
          <DarkmodeToggleButton />
        </div>
      </header>

      <div className="w-full px-6 py-10 sm:px-18">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-3 text-center sm:flex-row sm:items-center sm:justify-center sm:gap-8 sm:text-left">
          <Image
            src="/images/brand/signed_out_frog.svg"
            alt="Signed-out dashboard preview"
            width={320}
            height={240}
            className="hidden h-18 w-auto max-w-37.5 rounded-2xl object-contain sm:block sm:h-22 sm:max-w-42.5"
            priority
          />
          <div className="max-w-xl">
            <p className="text-dark text-[17px] font-bold tracking-tight md:text-[28px]">
              It&apos;s not easy being green.
              <br />
              Being compliant should be.
            </p>
          </div>
        </div>
        <Image
          className="ml-auto md:hidden"
          src="/images/brand/mobile_hero_image.svg"
          alt="lily pads"
          width={150}
          height={150}
        />
      </div>
    </div>
  )
}
