import Image from "next/image"
import MainFooter from "@/components/ui/main-footer"
import MainHeader from "@/components/ui/main-header"
import kermit from "@/public/images/brand/kermit.png"
import kermitPhone from "@/public/images/brand/kermit_phone.png"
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
      <div className="flex flex-1 flex-col gap-8 bg-gradient-radiant p-10">
        <div className="flex flex-1 flex-row items-start justify-center">
          <div className="relative min-h-160 w-full max-w-6xl rounded-xl bg-brand-primary p-10 shadow-sm">
            <div className="flex h-full flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl pt-12 text-left">
                <Link
                  className="absolute top-4 left-4 flex items-center gap-2 rounded-xl px-4 py-2 font-bold"
                  href="/"
                >
                  <ArrowLeft />
                  Home
                </Link>
                <p className="text-3xl font-extrabold tracking-tight">
                  Accessify: Our mission?
                </p>
                <p className="mt-2 text-lg text-muted-foreground">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Placeat animi alias ratione sunt at laboriosam quos fugiat
                  soluta qui vero fugit distinctio ea tempore non debitis natus,
                  maxime asperiores modi?
                </p>
                h
                <div className="mt-4 lg:hidden">
                  <Image
                    src={kermitPhone}
                    alt="Accessify"
                    className="mx-auto h-auto w-full max-w-60 object-contain sm:max-w-70"
                  />
                </div>
                <p className="mt-4 text-lg text-muted-foreground">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto
                  tenetur obcaecati ratione necessitatibus excepturi dignissimos
                  voluptatum, ipsa assumenda. Velit voluptas error sed soluta et
                  a molestias ea quo quis deleniti.
                </p>
                <p className="mt-4 text-lg text-muted-foreground">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Debitis dolor velit ea a dolorum labore accusamus dolores
                  eaque, voluptas, assumenda, quisquam quos possimus tempora
                  iste pariatur? Perferendis expedita omnis ea?
                </p>
              </div>
              <div className="hidden w-full max-w-md justify-end lg:flex">
                <Image
                  src={kermit}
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
