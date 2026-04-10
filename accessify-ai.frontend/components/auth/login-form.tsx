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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog"
import { useRouter } from "next/navigation"
import { loginAction } from "@/app/actions/auth"

const formSchema = z.object({
  username: z.string().min(1, "You need to fill in your username."),
  password: z.string().min(1, "You need to fill in your password."),
  keepSignedIn: z.boolean(),
})

type AuthForm = "login" | "register"

export function LoginForm({
  open,
  onOpenChangeAction,
  onSwitchAuthFormAction,
}: {
  open: boolean
  onOpenChangeAction: (open: boolean) => void
  onSwitchAuthFormAction: (target: AuthForm) => void
}) {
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
    router.push("/")
    router.refresh()
    setIsLoading(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChangeAction}>
      <form id="form-login" onSubmit={form.handleSubmit(onSubmit)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-center text-3xl">Login</DialogTitle>
            <DialogDescription>
              Enter your username and password to login.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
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
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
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
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <div className="flex flex-row justify-between">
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
                    <label htmlFor="form-login-signedin">
                      Keep me signed in
                    </label>
                  </div>
                )}
              />
              {/*TODO: Link this to the forgot password site*/}
              <a>Forgot password?</a>
            </div>
          </FieldGroup>
          <DialogFooter>
            <Field
              orientation="horizontal"
              className="flex flex-col justify-center gap-0"
            >
              <Button disabled={isLoading} type="submit" form="form-login">
                Sign In
              </Button>
              <p className="mt-5">New user?</p>
              <Button
                onClick={() => onSwitchAuthFormAction("register")}
                variant="link"
                className="cursor-pointer text-primary-foreground underline"
              >
                Register an Account
              </Button>
            </Field>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
