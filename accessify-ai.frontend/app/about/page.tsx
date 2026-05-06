import Image from "next/image";
import MainFooter from "@/components/ui/main-footer";
import MainHeader from "@/components/ui/main-header";
import kermit from "@/public/images/brand/kermit.png";
import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-svh flex flex-col">
      <MainHeader />
      <div className="flex flex-1 flex-col gap-8 p-10 [background:linear-gradient(90deg,#8BAE6B_2%,#CBFBB5_100%)]">
        <div className="flex flex-1 flex-row items-start justify-center">
          <div className="relative w-full max-w-6xl h-[640px] rounded-xl bg-slate-50/60 p-10 shadow-sm">
            <div className="flex h-full flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-md text-left">
                <button className="absolute left-4 top-4 rounded-xl px-4 py-2 font-bold text-black hover:bg-accent">
                  <Link href="/"> Home </Link>
                </button>
                <div className="absolute left-6 top-16 max-w-md">
                  <p className="text-[#111] text-3xl font-extrabold tracking-tight">
                    Accessify: Our mission?
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                    Paste your website link below. Accessify scans your website and
                    generates the HTML/CSS fixes you need to stay legal and
                    accessible.
                  </p>
                </div>
              </div>
              <div className="flex w-full max-w-md justify-end">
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
      <MainFooter/>
    </div>
  )
}