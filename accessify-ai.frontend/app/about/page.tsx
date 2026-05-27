import Image from "next/image"
import MainFooter from "@/components/ui/main-footer"
import MainHeader from "@/components/ui/main-header"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "About us",
}

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col">
      <MainHeader />
      <main
        id="main-content"
        aria-labelledby="about-page-title"
        className="flex flex-1 flex-col bg-gradient-radiant p-4"
      >
        <div className="flex flex-1 flex-col items-center justify-center">
          <div className="w-full max-w-6xl rounded-xl bg-brand-primary lg:p-6 p-5 shadow-sm">
            <Link
              className="mb-6 flex w-fit items-center gap-2 rounded-xl px-4 py-2 font-bold text-foreground hover:bg-muted"
              aria-label="Go back to the home page"
              href="/"
            >
              <ArrowLeft/>
              Home
            </Link>

            <section className="mb-16">
              <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-2xl text-left">
                  <header>
                    <h1
                      id="about-page-title"
                      className="text-4xl font-extrabold tracking-tight text-foreground"
                    >
                      Accessify: Our Mission
                    </h1>
                  </header>

                  <div className="mt-6 space-y-4 text-justify text-lg text-muted-foreground">
                    <p className="text-justify">
                      At Accessify, we believe that digital accessibility should
                      be simple, understandable, and achievable for everyone —
                      not just developers.
                    </p>

                    <p className="text-justify">
                      Our mission is to empower e-commerce website owners to
                      make their websites accessible and compliant with the
                      European Accessibility Act (EAA), without needing
                      technical expertise. Accessibility laws are becoming
                      increasingly important, and non-compliance can lead to
                      serious consequences, including heavy fines. But more
                      importantly, inaccessible websites exclude millions of
                      users.
                    </p>

                    <p className="text-justify">
                      That&apos;s why we created Accessify.
                    </p>

                    <p className="text-justify">
                      We provide an easy-to-use website scanner designed
                      specifically for non-technical users. Instead of
                      overwhelming you with complex reports, Accessify clearly
                      explains accessibility issues in plain language — so you
                      can understand what&apos;s wrong, why it matters, and how
                      to fix it.
                    </p>

                    <p className="text-justify">
                      Our goal is not just to identify problems, but to guide
                      you toward solutions. With actionable insights and
                      step-by-step support, we help you improve your
                      website&apos;s accessibility while saving time, effort,
                      and potential legal risks.
                    </p>

                    <p className="text-justify">
                      At its core, Accessify is about inclusion. By making
                      accessibility easier, we help businesses create better
                      experiences for all users — regardless of ability.
                    </p>
                  </div>

                  {/* Mobile Frog Image */}
                  <aside className="mt-6 lg:hidden flex items-center justify-center">
                    <Image
                      src={"/images/brand/frogz.png"}
                      alt=""
                      aria-hidden="true"
                      className="h-auto w-full max-w-sm object-contain"
                      width={454}
                      height={362}
                    />
                  </aside>
                </div>

                {/* Desktop Frog Image */}
                <aside className="hidden w-full max-w-sm lg:mt-24 lg:flex lg:justify-end">
                  <Image
                    src={"/images/brand/about_us_frogs.svg"}
                    alt=""
                    aria-hidden="true"
                    className="h-auto w-full object-contain"
                    width={454}
                    height={362}
                  />
                </aside>
              </div>
            </section>

            <footer>
              <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
                <section>
                  <h2 className="mb-4 text-2xl font-bold text-foreground">
                    The Team
                  </h2>
                  <p className="text-justify text-lg leading-relaxed text-muted-foreground">
                    The team behind Accessify consists of eight Chas Academy
                    students: Elvira Mariesdotter, Emma Karlholm, Gustav Keller,
                    Jenny Précenth, Johannes Flodin, Sam Jaudat, Theo
                    Lilliesköld, and Rabbiya Waqar.
                  </p>
                </section>

                <section>
                  <h2 className="mb-4 text-2xl font-bold text-foreground">
                    Credit
                  </h2>
                  <ul className="space-y-1 text-lg text-muted-foreground">
                    <li>Pond icons created by IconBaandar - Flaticon</li>
                    <li>Frog icons created by Freepik - Flaticon</li>
                    <li>Lotus icons created by amonrat rungreangfangsai - Flaticon</li>
                    <li>Lotus icons created by Freepik - Flaticon</li>
                    <li>Legal icons created by Freepik - Flaticon</li>
                  </ul>
                </section>
              </div>
            </footer>
          </div>
        </div>
      </main>
      <MainFooter />
    </div>
  )
}
