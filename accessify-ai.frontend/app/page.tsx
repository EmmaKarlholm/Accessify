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

      <main
        id="main-content"
        className="flex flex-1 flex-col gap-16 p-10 pb-20"
      >
        <DataFlowExplanation />
        <div className="flex flex-row items-start justify-center">
          <div className="w-full max-w-2xl rounded-xl bg-brand-primary p-6 text-center shadow-sm">
            <p className="text-2xl font-extrabold tracking-tight">
              Ready to hop into compliance?
            </p>
            <p className="mt-2 text-sm sm:text-base">
              Create an account and begin to improve your website!
            </p>
            <div className="px-4">
              <div className="mt-6 flex w-full max-w-md flex-col gap-3 sm:max-w-2xl sm:items-center">
                <CreateAccountFormButton btnText="Get Started" />
              </div>
            </div>
          </div>
        </div>
      </main>
      <MainFooter />
      {token && userId && <ResetPasswordForm token={token} userId={userId} />}
      {signin && <SigninModal />}
    </div>
  )
}
