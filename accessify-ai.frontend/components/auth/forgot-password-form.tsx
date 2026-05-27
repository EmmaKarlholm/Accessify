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
import { DialogHeader, DialogTitle } from "../ui/dialog"
import { forgotPasswordAction } from "@/app/actions/forgot-password"
import { ArrowLeft } from "lucide-react"
import { Spinner } from "../ui/spinner"

const formSchema = z.object({
  email: z.email().min(1, "You need to fill in your email."),
})

type LoginFormProps = {
  switchToRegisterAction: () => void
  switchToLoginAction: () => void
}

export function ForgotPasswordForm({
  switchToRegisterAction,
  switchToLoginAction,
}: LoginFormProps) {
  const [isLoading, setIsLoading] = React.useState(false)
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  })

  async function onSubmit(formData: z.infer<typeof formSchema>) {
    setIsLoading(true)

    const result = await forgotPasswordAction(formData)

    if (!result.success) {
      form.setError("email", {
        type: "server",
        message: result.message,
      })
      setIsLoading(false)
      return
    }

    toast.success("Request sent!")
    setIsLoading(false)
  }

  return (
    <form id="form-forgot-password" onSubmit={form.handleSubmit(onSubmit)}>
      <DialogHeader>
        <Button
          onClick={switchToLoginAction}
          type="button"
          variant="link"
          size="sm"
          className="absolute top-5 left-5 cursor-pointer text-text-black"
        >
          <div className="flex flex-row items-center gap-1">
            <ArrowLeft />
            Sign In
          </div>
        </Button>
        <DialogTitle className="mt-15 text-center text-3xl font-bold">
          Reset Password
        </DialogTitle>
      </DialogHeader>
      <FieldGroup className="mt-10">
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-forgot-password">Email</FieldLabel>
              <Input
                {...field}
                id="form-forgot-password-email"
                aria-invalid={fieldState.invalid}
                placeholder="Type in your email..."
                autoComplete="off"
                className="rounded-none border border-text-black py-6 text-sm"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <p className="text-center">
          If the provided email address is registered to an Accessify account,
          an email with a reset link will be sent out.
        </p>
        <Button
          disabled={isLoading}
          type="submit"
          form="form-forgot-password"
          size="lg"
          className="mx-auto mt-5 min-w-48 rounded-3xl bg-ui-moss-green px-6 py-5 text-lg hover:bg-btn-primary-hover active:bg-btn-primary-pressed"
        >
          Request New Password
          {isLoading && <Spinner data-icon="inline-end" className="size-6" />}
        </Button>
        <div className="mt-5 flex flex-col text-center">
          <p>New user?</p>
          <Button
            onClick={switchToRegisterAction}
            type="button"
            variant="link"
            className="cursor-pointer text-text-black underline"
          >
            Register an Account
          </Button>
        </div>
      </FieldGroup>
    </form>
  )
}
