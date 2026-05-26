import Image from "next/image"
import MainFooter from "@/components/ui/main-footer"
import MainHeader from "@/components/ui/main-header"
import WcagFrog from "@/public/images/brand/wcag_frog.svg"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "About WCAG",
}

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col">
      <MainHeader />
      <main
        id="main-content"
        aria-labelledby="wcag-page-title"
        className="flex flex-1 flex-col gap-8 p-10"
      >
        <div className="flex flex-1 flex-row items-start justify-center">
          <div className="relative min-h-160 w-full max-w-7xl rounded-xl bg-brand-primary p-10 shadow-sm">
            <div className="flex h-full flex-col gap-10">
              <div className="pt-12">
                <h1
                  id="wcag-page-title"
                  className="mb-6 text-4xl font-extrabold tracking-tight text-foreground"
                >
                  WCAG, and Why it Matters
                </h1>

                <Link
                  className="absolute top-4 left-4 flex items-center gap-2 rounded-xl px-4 py-2 font-bold text-foreground"
                  aria-label="Go back to the home page"
                  href="/"
                >
                  <ArrowLeft />
                  Home
                </Link>

                <div className="grid gap-10 sm:grid-cols-2 sm:items-start">
                  <div className="max-w-2xl text-left">
                    <h2 className="text-3xl font-extrabold tracking-tight text-foreground">
                      What is WCAG
                    </h2>

                    <p className="mt-6 text-base text-foreground sm:text-lg">
                      The World Wide Web Consortium created the Web Content
                      Accessibility Guidelines (WCAG) to help make websites
                      accessible to everyone, including people with
                      disabilities. WCAG is a set of internationally recognized
                      guidelines that explain how to design and develop websites
                      that are easier to use for people with visual, hearing,
                      motor, and cognitive impairments. These guidelines help
                      ensure that websites{" "}
                    </p>
                    <ul className="mt-4 list-disc space-y-1 pl-6 text-base text-foreground sm:text-lg">
                      <li>Easy to see and read</li>
                      <li>
                        Easy to navigate using a keyboard or screen reader
                      </li>
                      <li>Understandable and user-friendly</li>
                      <li>Compatible with assistive technologies</li>
                    </ul>
                    <p className="mt-4 text-base text-foreground sm:text-lg">
                      WCAG is built around four main principles: websites should
                      be Perceivable, Operable, Understandable, and Robust.
                    </p>
                  </div>

                  <div className="flex justify-center sm:order-3 sm:col-span-2">
                    <Image
                      src={WcagFrog}
                      alt="Accessify branding illustration"
                      width={614}
                      height={168}
                    />
                  </div>

                  <div className="sm:order-2 sm:pr-6">
                    <h2 className="text-3xl font-extrabold tracking-tight text-foreground">
                      Why does it matter?
                    </h2>

                    <p className="mt-6 text-base text-foreground sm:text-lg">
                      Accessibility is not only about following laws — it is
                      about creating inclusive digital experiences for everyone.
                      Millions of people rely on accessible websites in their
                      daily lives. If a website is difficult to navigate,
                      missing text alternatives, or impossible to use with
                      assistive tools, many users may be excluded from accessing
                      products, services, and information.
                      <br />
                      Following WCAG helps businesses:
                    </p>
                    <ul className="mt-4 list-disc space-y-1 pl-6 text-base text-foreground sm:text-lg">
                      <li>
                        Comply with accessibility laws such as the European
                        Accessibility Act EAA
                      </li>
                      <li>Reduce the risk of legal issues and fines</li>
                      <li>Improve user experience for all visitors</li>
                      <li>Reach a wider audience</li>
                      <li>Build trust and strengthen their brand reputation</li>
                    </ul>
                    <p className="mt-4 text-base text-foreground sm:text-lg">
                      Accessibility improvements often benefit everyone — not
                      just users with disabilities. Clear navigation, readable
                      content, and well-structured websites create a better
                      experience for all users.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <MainFooter />
    </div>
  )
}
