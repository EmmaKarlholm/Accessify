"use client"
import * as React from "react"
import * as z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog"
import { getResetPasswordEmail } from "@/app/actions/get-email-from-token"
import { resetPasswordAction } from "@/app/actions/reset-password"
import { ResetPasswordRequest } from "@/lib/api/generated/models"
import { useRouter } from "next/navigation"
import { Spinner } from "../ui/spinner"

const formSchema = z
  .object({
    token: z.string(),
    userId: z.string(),
    password: z.string().min(12, "Password must be at least 12 characters."),
    confirmPassword: z
      .string()
      .min(12, "Password must be at least 12 characters."),
  })
  .refine(data => data.password === data.confirmPassword, {
    error:
      "The passwords you provided do not match. Ensure they are identical and try again",
    path: ["confirmPassword"],
  })

type UrlParams = {
  token: string
  userId: string
}

export function ResetPasswordForm({ token, userId }: UrlParams) {
  const [isLoading, setIsLoading] = React.useState(false)
  const [success, setSuccess] = React.useState(false)
  const [email, setEmail] = React.useState<string | null>(null)
  const router = useRouter()
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      token,
      userId,
      password: "",
      confirmPassword: "",
    },
  })

  React.useEffect(() => {
    getResetPasswordEmail(userId, token).then(result => {
      if (result.success) {
        setEmail(result.email)
      }
    })
  }, [userId, token])

  async function onSubmit(formData: z.infer<typeof formSchema>) {
    setIsLoading(true)

    const resetPasswordData: ResetPasswordRequest = {
      userId: formData.userId,
      newPassword: formData.password,
      passwordResetToken: formData.token,
    }

    const result = await resetPasswordAction(resetPasswordData)

    if (!result.success) {
      if (result.validationErrors) {
        const messages = Object.values(result.validationErrors).flat()
        form.setError("password", {
          type: "server",
          message: (messages as string[]).join(" "),
        })
      } else {
        form.setError("password", {
          type: "server",
          message: result.message,
        })
      }

      setIsLoading(false)
      return
    }

    setSuccess(true)
    setEmail(result.email ?? null)
    toast.success("Password reset successful!")

    setIsLoading(false)
  }

  return (
    <Dialog open>
      <DialogContent
        className="md:w-full md:max-w-xl md:-translate-x-1/2 md:-translate-y-1/2 md:px-20 md:py-10"
        showCloseButton={false}
      >
        {success ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <div className="border-success-base flex h-10 w-10 items-center justify-center rounded-full border-3 border-message-success">
              <svg
                className="text-success-base h-8 w-8 text-message-success"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <DialogHeader>
              <DialogTitle className="text-center text-3xl font-bold text-black">
                Password updated!
              </DialogTitle>
            </DialogHeader>

            <p className="text-center text-sm text-black">
              {email ? (
                <>
                  The password for <span className="font-bold">{email}</span>{" "}
                  has been updated.
                </>
              ) : (
                "Your password has been updated."
              )}
            </p>

            <form
              onSubmit={event => {
                event.preventDefault()
                router.push("/?signin=true")
              }}
            >
              <Button
                type="submit"
                autoFocus
                size="lg"
                className="rounded-full bg-ui-moss-green px-8 text-accent-foreground hover:bg-btn-primary-hover active:bg-btn-primary-pressed"
              >
                Sign in
              </Button>
            </form>
          </div>
        ) : (
          <form id="form-reset-password" onSubmit={form.handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle className="text-center text-3xl font-bold">
                Create new password
              </DialogTitle>
            </DialogHeader>
            <FieldGroup className="mt-10">
              <p className="-translate-y-2 text-center text-sm">
                {email ? (
                  <>Please enter a new password associated with {email}</>
                ) : (
                  <>Loading...</>
                )}
              </p>
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-reset-pw">
                      New Password
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-reset-pw"
                      type="password"
                      aria-invalid={fieldState.invalid}
                      placeholder="Type in a secure password..."
                      autoComplete="off"
                      className="py-6 text-lg"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="confirmPassword"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-reset-confirmpw">
                      Repeat New Password
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-reset-confirmpw"
                      type="password"
                      aria-invalid={fieldState.invalid}
                      placeholder="Repeat the new password..."
                      autoComplete="off"
                      className="py-6 text-lg"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Button
                disabled={isLoading}
                type="submit"
                size="lg"
                className="mx-auto mt-5 min-w-48 rounded-3xl bg-ui-moss-green py-1.25 text-lg hover:bg-btn-primary-hover active:bg-btn-primary-pressed"
              >
                Confirm new password
                {isLoading && (
                  <Spinner data-icon="inline-end" className="size-6" />
                )}
              </Button>
            </FieldGroup>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
