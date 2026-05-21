import SignedOutHeroHeader from "@/components/ui/signed-out-hero-header"
import MainFooter from "@/components/ui/main-footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import DataFlowExplanation from "@/components/ui/data-flow-explanation"
import { ResetPasswordForm } from "@/components/auth/reset-password-form"
import { SigninModal } from "@/components/auth/signin-modal"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Make your website accessible",
}

//TODO: add theos new buttons he is creating for the global header here so it looks the same.
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ token?: string; userId?: string; signin?: string }>
}) {
  const { token, userId, signin } = await searchParams

  return (
    <div className="flex min-h-svh flex-col">
      <SignedOutHeroHeader />

      <div className="flex flex-1 flex-col gap-16 bg-gradient-radiant p-10 pb-20">
        <div className="flex flex-row items-start justify-center">
          <div className="w-full max-w-2xl rounded-xl bg-brand-primary p-6 text-center shadow-sm">
            <p className="text-2xl font-extrabold tracking-tight text-text-black">
              Ready to hop into compliance?
            </p>
            <p className="mt-2 text-sm text-text-black sm:text-base">
              Paste your website link below.{" "}
              <span className="font-bold">Accessify</span> scans your website
              and generates the HTML/CSS fixes you need to stay legal and
              accessible.
            </p>
            <div className="flex justify-center px-4">
              <div className="mt-6 flex w-full max-w-md flex-col gap-3 sm:max-w-2xl sm:flex-row sm:items-center">
                <Input
                  type="url"
                  placeholder="Your website URL here"
                  className="border-text-dar h-12 flex-1 rounded-none bg-ui-white px-4 text-sm outline-none"
                />
                <Button className="h-10 rounded-full bg-brand-accent px-6 text-lg whitespace-nowrap text-ui-white hover:bg-btn-primary-2-hover active:bg-btn-primary-2-pressed">
                  Accessify!
                </Button>
              </div>
            </div>
          </div>
        </div>
        <DataFlowExplanation />
      </div>
      <MainFooter />
      {token && userId && <ResetPasswordForm token={token} userId={userId} />}
      {signin && <SigninModal />}
    </div>
  )
}
