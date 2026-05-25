"use client"

import Link from "next/link"
import { Button } from "./button"
import { TosAndGdprModal } from "./tos-gdpr-modal"
import { useState } from "react"

export default function MainFooter() {
  const [tosOpen, setTosOpen] = useState(false)
  return (
    <footer className="flex h-16.5 w-full flex-col items-center justify-between bg-brand-kermit-green py-2.5 sm:flex-row sm:px-16 md:h-12">
      <nav aria-label="Footer navigation" className="flex gap-2 font-medium no-underline md:gap-8 md:font-normal lg:gap-16">
        <Link className="text-dark text-base md:text-lg" href="/about">
          About Accessify
        </Link>
        <Link className="text-dark text-base md:text-lg" href="/wcag">
          What is WCAG?
        </Link>
        <Button
          variant="link"
          aria-haspopup="dialog"
          aria-expanded={tosOpen}
          className="text-dark h-auto p-0 text-base font-medium hover:no-underline md:text-lg md:font-normal"
          onClick={() => setTosOpen(true)}
        >
          Privacy Policy
        </Button>
        <TosAndGdprModal open={tosOpen} onOpenChange={setTosOpen} />
      </nav>
      <div className="font-medium md:font-normal">
        <p className="text-dark text-base md:text-lg">Accessify &copy; 2026</p>
      </div>
    </footer>
  )
}
