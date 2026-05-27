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
import { Checkbox } from "../ui/checkbox"
import { DialogHeader, DialogTitle } from "../ui/dialog"
import { useRouter } from "next/navigation"
import { loginAction } from "@/app/actions/auth"
import { Spinner } from "../ui/spinner"

const formSchema = z.object({
  username: z.string().min(1, "You need to fill in your username."),
  password: z.string().min(1, "You need to fill in your password."),
  keepSignedIn: z.boolean(),
})

type LoginFormProps = {
  switchToRegisterAction: () => void
  switchToForgotPasswordAction: () => void
}

export function LoginForm({
  switchToRegisterAction,
  switchToForgotPasswordAction,
}: LoginFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = React.useState(false)
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
      keepSignedIn: false,
    },
  })

  async function onSubmit(formData: z.infer<typeof formSchema>) {
    setIsLoading(true)

    const result = await loginAction(formData)

    if (!result.success) {
      form.setError("password", {
        type: "server",
        message:
          "The username or password you entered doesn't match our records. Please check and try again",
      })
      setIsLoading(false)
      return
    }

    toast.success("Logged in!")
    router.push("/dashboard")
    router.refresh()
    setIsLoading(false)
  }

  return (
    <form id="form-login" onSubmit={form.handleSubmit(onSubmit)}>
      <DialogHeader className="text-center">
        <DialogTitle className="text-2xl font-bold md:text-[28px]">
          Sign in to Accessify
        </DialogTitle>
      </DialogHeader>
      <FieldGroup className="mt-4 gap-2">
        <Controller
          name="username"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-login" className="text-xs md:text-sm">
                Username<span className="-ml-2 text-issue-critical">*</span>
              </FieldLabel>
              <Input
                {...field}
                id="form-login-username"
                aria-invalid={fieldState.invalid}
                placeholder="Type in your username..."
                autoComplete="off"
                className="rounded-none border border-text-black py-6 text-sm"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel
                htmlFor="form-login-title"
                className="text-xs md:text-sm"
              >
                Password<span className="-ml-2 text-issue-critical">*</span>
              </FieldLabel>
              <Input
                {...field}
                id="form-login-password"
                aria-invalid={fieldState.invalid}
                placeholder="Type in your password..."
                autoComplete="off"
                type="password"
                className="rounded-none border border-text-black py-6 text-sm"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <div className="flex w-full items-center justify-between">
          <Controller
            name="keepSignedIn"
            control={form.control}
            render={({ field }) => (
              <div className="flex items-center space-x-2 text-xs md:text-sm">
                <Checkbox
                  id="form-login-signedin"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
                <label htmlFor="form-login-signedin">Keep me signed in</label>
              </div>
            )}
          />
          <Button
            type="button"
            onClick={switchToForgotPasswordAction}
            variant="link"
            className="m-0 cursor-pointer self-start p-0 text-xs font-normal text-text-black underline md:text-sm"
          >
            Forgot Password?
          </Button>
        </div>
        <Button
          disabled={isLoading}
          type="submit"
          form="form-login"
          size="lg"
          className="mx-auto rounded-3xl bg-ui-moss-green px-6 py-5 text-[17px] font-normal hover:bg-btn-primary-hover active:bg-btn-primary-pressed md:text-xl"
        >
          Sign In
          {isLoading && <Spinner data-icon="inline-end" className="size-6" />}
        </Button>
      </FieldGroup>
      <div className="mt-2 flex flex-col text-center">
        <p className="text-xs md:text-sm">New user?</p>
        <Button
          type="button"
          onClick={switchToRegisterAction}
          variant="link"
          className="cursor-pointer text-xs font-normal text-text-black underline md:text-sm"
        >
          Register an Account
        </Button>
      </div>
    </form>
  )
}
