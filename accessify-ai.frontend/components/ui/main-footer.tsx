"use client"

import Link from "next/link"
import { TosAndGdprModal } from "./tos-gdpr-modal"
import { useState } from "react"

export default function MainFooter() {
  const [tosOpen, setTosOpen] = useState(false)
  return (
    <footer className="flex sm:h-11.5 h-fit w-full flex-col items-center justify-between bg-brand-kermit-green py-2.5 sm:flex-row sm:px-16 md:h-12">
      <nav aria-label="Footer navigation" className="flex gap-4 font-medium no-underline md:gap-8 md:font-normal lg:gap-16 pl-4 pr-4 *:text-center *:font-normal">
        <Link className="text-dark text-base md:text-lg" href="/about">
          About Accessify
        </Link>
        <Link className="text-dark text-base md:text-lg" href="/wcag">
          What is WCAG?
        </Link>
        <Link
        href={""}
          aria-haspopup="dialog"
          aria-expanded={tosOpen}
          className="text-dark text-base md:text-lg"
          onClick={() => setTosOpen(true)}
        >
          Privacy Policy
        </Link>
        <TosAndGdprModal open={tosOpen} onOpenChange={setTosOpen} />
      </nav>
      <div className="font-medium md:font-normal">
        <p className="text-dark text-base md:text-lg">Accessify &copy; 2026</p>
      </div>
    </footer>
  )
}
