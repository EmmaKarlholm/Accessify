import SignedOutHeroHeader from "@/components/ui/signed-out-hero-header"
import MainFooter from "@/components/ui/main-footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import DataFlowExplanation from "@/components/ui/data-flow-explanation"

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col">
      <SignedOutHeroHeader />
      <div className="flex flex-1 flex-col gap-16 bg-gradient-radiant p-10 pb-20">
        <div className="flex flex-row items-start justify-center">
          <div className="w-full max-w-2xl rounded-xl bg-brand-primary p-6 text-center shadow-sm">
            <p className="text-2xl font-extrabold tracking-tight">
              Ready to hop into compliance?
            </p>
            <p className="mt-2 text-sm sm:text-base">
              Paste your website link below.{" "}
              <span className="font-bold">Accessify</span> scans your website
              and generates the HTML/CSS fixes you need to stay legal and
              accessible.
            </p>
            <div className="flex justify-center">
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Input
                  type="url"
                  placeholder="Your website URL here"
                  className="h-12 w-80 rounded-none border-gray-400 bg-ui-white px-4 text-sm shadow-[inset_1px_1px_2px_rgba(0,0,0,0.1)] outline-none focus-visible:border-blue-400 focus-visible:ring-0"
                />
                <Button className="h-10 rounded-full bg-brand-accent px-6 text-lg text-ui-white">
                  Accessify!
                </Button>
              </div>
            </div>
          </div>
        </div>
        <DataFlowExplanation />
      </div>
      <MainFooter />
    </div>
  )
}
