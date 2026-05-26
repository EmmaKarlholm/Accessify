import SignedOutHeroHeader from "@/components/ui/signed-out-hero-header"
import MainFooter from "@/components/ui/main-footer"
import DataFlowExplanation from "@/components/ui/data-flow-explanation"
import { ResetPasswordForm } from "@/components/auth/reset-password-form"
import { SigninModal } from "@/components/auth/signin-modal"
import { Metadata } from "next"
import { CreateAccountFormButton } from "@/components/ui/create-account-form-button"

export const metadata: Metadata = {
  title: "Make your website accessible",
}
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ token?: string; userId?: string; signin?: string }>
}) {
  const { token, userId, signin } = await searchParams

  return (
    <main id="main-content" className="flex min-h-svh flex-col">
      <SignedOutHeroHeader />

      <main
        id="main-content"
        className="flex flex-1 flex-col gap-16 p-10 pb-20"
      >
        <DataFlowExplanation />
        <div className="flex flex-row items-start justify-center">
          <div className="w-full max-w-92.5 rounded-3xl bg-brand-primary px-5 py-4 text-center shadow-sm md:max-w-216 md:py-7.5">
            <p className="text-2xl font-extrabold tracking-tight">
              Ready to hop into compliance?
            </p>
            <p className="mt-4 text-sm md:text-lg">
              Create an account and begin to improve your website!
            </p>
            <div className="mt-8 justify-center">
              <CreateAccountFormButton btnText="Get Started" />
            </div>
          </div>
        </div>
      </main>
      <MainFooter />
      {token && userId && <ResetPasswordForm token={token} userId={userId} />}
      {signin && <SigninModal />}
    </main>
  )
}
