import Image from "next/image"
import MainFooter from "@/components/ui/main-footer"
import MainHeader from "@/components/ui/main-header"
import glassesKermit from "@/public/images/brand/glasses_kermit.png"
import kermitPhone2 from "@/public/images/brand/kermit_phone_2.png"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col">
      <MainHeader />
      <div className="flex flex-1 flex-col gap-8 bg-gradient-radiant p-10">
        <div className="flex flex-1 flex-row items-start justify-center">
          <div className="relative min-h-160 w-full max-w-7xl rounded-xl bg-brand-primary p-10 shadow-sm">
            <div className="flex h-full flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl pt-12 text-left">
                <Link
                  className="absolute top-4 left-4 flex items-center gap-2 rounded-xl px-4 py-2 font-bold"
                  href="/"
                >
                  <ArrowLeft />
                  Home
                </Link>
                <p className="text-3xl font-extrabold tracking-tight text-[#111]">
                  WCAG, and Why it Matters
                </p>
                <p className="mt-2 text-lg font-bold text-[#111]">
                  What is WCAG?
                </p>
                <p className="mt-2 text-lg text-[#111]">
                  The World Wide Web Consortium created the Web Content
                  Accessibility Guidelines (WCAG) to help make websites
                  accessible to everyone, including people with disabilities.
                  WCAG is a set of internationally recognized guidelines that
                  explain how to design and develop websites that are easier to
                  use for people with visual, hearing, motor, and cognitive
                  impairments. These guidelines help ensure that websites{" "}
                </p>
                <ul className="list-disc space-y-1 pl-6 text-[#111]">
                  <li>Easy to see and read</li>
                  <li>Easy to navigate using a keyboard or screen reader</li>
                  <li>Understandable and user-friendly</li>
                  <li>Compatible with assistive technologies</li>
                </ul>
                <p className="mt-2 text-lg text-[#111]">
                  WCAG is built around four main principles: websites should be
                  Perceivable, Operable, Understandable, and Robust.
                </p>
                <div className="mt-4 lg:hidden">
                  <Image
                    src={kermitPhone2}
                    alt="Accessify"
                    className="mx-auto h-auto w-full max-w-[240px] object-contain sm:max-w-[280px]"
                  />
                </div>
                <p className="mt-2 text-lg font-bold text-[#111]">
                  Why Does WCAG Matter?
                </p>

                <p className="mt-4 text-lg text-[#111]">
                  Accessibility is not only about following laws — it is about
                  creating inclusive digital experiences for everyone. Millions
                  of people rely on accessible websites in their daily lives. If
                  a website is difficult to navigate, missing text alternatives,
                  or impossible to use with assistive tools, many users may be
                  excluded from accessing products, services, and information.
                  <br />
                  Following WCAG helps businesses:
                </p>
                <ul className="list-disc space-y-1 pl-6 text-[#111]">
                  <li>
                    Comply with accessibility laws such as the European
                    Accessibility Act EAA
                  </li>
                  <li>Reduce the risk of legal issues and fines</li>
                  <li>Improve user experience for all visitors</li>
                  <li>Reach a wider audience</li>
                  <li>Build trust and strengthen their brand reputation</li>
                </ul>
                <p className="mt-4 text-lg text-[#111]">
                  Accessibility improvements often benefit everyone — not just
                  users with disabilities. Clear navigation, readable content,
                  and well-structured websites create a better experience for
                  all users.
                </p>
              </div>
              <div className="hidden w-full max-w-md justify-end lg:flex">
                <Image
                  src={glassesKermit}
                  alt="Accessify"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <MainFooter />
    </div>
  )
}
