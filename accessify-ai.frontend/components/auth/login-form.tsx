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
import { DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog"
import { useRouter } from "next/navigation"
import { loginAction } from "@/app/actions/auth"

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
          "The email or password you entered doesn't match our records. Please check and try again",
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
        <DialogTitle className="text-3xl">Login</DialogTitle>
        <DialogDescription>
          Enter your username and password to login.
        </DialogDescription>
      </DialogHeader>
      <FieldGroup className="mt-10">
        <Controller
          name="username"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-login">Username</FieldLabel>
              <Input
                {...field}
                id="form-login-username"
                aria-invalid={fieldState.invalid}
                placeholder="Type in your username..."
                autoComplete="off"
                className="py-6 text-lg"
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
              <FieldLabel htmlFor="form-login-title">Password</FieldLabel>
              <Input
                {...field}
                id="form-login-password"
                aria-invalid={fieldState.invalid}
                placeholder="Type in your password..."
                autoComplete="off"
                type="password"
                className="py-6 text-lg"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <div className="flex flex-col gap-1">
          <Button
            type="button"
            onClick={switchToForgotPasswordAction}
            variant="link"
            className="m-0 cursor-pointer self-start p-0 underline"
          >
            Forgot Password?
          </Button>
          <Controller
            name="keepSignedIn"
            control={form.control}
            render={({ field }) => (
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="form-login-signedin"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
                <label htmlFor="form-login-signedin">Keep me signed in</label>
              </div>
            )}
          />
        </div>
        <Button
          disabled={isLoading}
          type="submit"
          form="form-login"
          size="lg"
          className="mx-auto mt-5 rounded-3xl px-4 py-5 text-xl"
        >
          Sign In
        </Button>
      </FieldGroup>
      <div className="mt-5 flex flex-col text-center">
        <p>New user?</p>
        <Button
          type="button"
          onClick={switchToRegisterAction}
          variant="link"
          className="cursor-pointer underline"
        >
          Register an Account
        </Button>
      </div>
    </form>
  )
}
