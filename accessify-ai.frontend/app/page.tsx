import React from "react"
import SignedOutHeroHeader from "@/components/ui/signed-out-hero-header"
import MainFooter from "@/components/ui/main-footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
//TODO: add theos new buttons he is creating for the global header here so it looks the same.
export default function Page() {
  return (
    <div className="min-h-svh flex flex-col">
      <SignedOutHeroHeader />
      <div className="flex flex-1 flex-col gap-8 p-10 [background:linear-gradient(90deg,#8BAE6B_2%,#CBFBB5_100%)]">
        <div className="flex flex-1 flex-row items-start justify-center">
          <div className="w-full max-w-2xl rounded-xl bg-slate-50/60 p-6 text-center shadow-sm">
            <p className="text-[#111] text-2xl font-extrabold tracking-tight">
              Ready to hop into compliance?
            </p>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Paste your website link below. Accessify scans your website and
              generates the HTML/CSS fixes you need to stay legal and
              accessible.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Input
                type="url"
                placeholder="Your website URL here"
                className="h-11 flex-1 rounded-none border-gray-400 bg-[#f9f9f9] px-4 text-sm shadow-[inset_1px_1px_2px_rgba(0,0,0,0.1)] focus-visible:ring-0 focus-visible:border-blue-400 outline-none"
              />
              <Button className="h-10 rounded-full bg-accent-shade-500 px-6 text-lg text-white">
                accessify!
              </Button>
            </div>
          </div>
        </div>
      </div>
      <MainFooter/>
    </div>
  )
}
