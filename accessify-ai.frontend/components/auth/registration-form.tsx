"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import * as z from "zod"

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
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog"
import { CreateUserRequest } from "@/lib/api/generated/models"

type AuthForm = "login" | "register"

const formSchema = z
  .object({
    username: z.string().min(1, "You need to fill in a username."),
    fullname: z.string().min(1, "You need to fill in a name"),
    password: z.string().min(12, "Password must be at least 12 characters."),
    confirmPassword: z
      .string()
      .min(12, "Password must be at least 12 characters."),
    email: z
      .email("Input must be an email")
      .min(1, "You need to fill in an email"),

    checkbox: z.boolean().refine((value) => value === true, {
      error: "You must accept the Terms of Service",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Passwords do not match.",
    path: ["confirmPassword"],
  })
export function RegistrationForm({
  open,
  onOpenChangeAction,
  onSwitchAuthFormAction,
}: {
  open: boolean
  onOpenChangeAction: (open: boolean) => void
  onSwitchAuthFormAction: (target: AuthForm) => void
}) {
  const router = useRouter()
  const [submitError, setSubmitError] = useState<string | null>(null)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      fullname: "",
      email: "",
      password: "",
      confirmPassword: "",
      checkbox: false,
    },
  })

  async function onSubmit(data: z.infer<typeof formSchema>) {
    // Clears earlier errors
    form.clearErrors()
    setSubmitError(null)

    const newUser: CreateUserRequest = {
      username: data.username,
      name: data.fullname,
      email: data.email,
      password: data.password,
    }

    const headers: Headers = new Headers()
    headers.set("Content-Type", "application/json")

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_PROXY_URL}/api/users`,
      {
        method: "POST",
        headers: headers,
        body: JSON.stringify(newUser),
      }
    )

    if (!response.ok) {
      const errorText = await response.text()

      try {
        const parsedErrorText = JSON.parse(errorText)
        setSubmitError(parsedErrorText?.[0]?.description ?? errorText)
      } catch {
        setSubmitError(errorText)
      }

      return
    }

    onOpenChangeAction(false)
    router.push("/userDashboard")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChangeAction}>
      <form id="form-register" onSubmit={form.handleSubmit(onSubmit)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-center text-3xl">
              Create an Accessify account
            </DialogTitle>
          </DialogHeader>

          <FieldGroup>
            <Controller
              name="username"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-register-username">
                    Username
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-register-username"
                    aria-invalid={fieldState.invalid}
                    placeholder="Type in a username..."
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="fullname"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-register-fullname">
                    Full name
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-register-fullname"
                    aria-invalid={fieldState.invalid}
                    placeholder="Type in your full name..."
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-register-email">Email</FieldLabel>
                  <Input
                    {...field}
                    id="form-register-email"
                    aria-invalid={fieldState.invalid}
                    placeholder="Type in an email..."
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
                  <FieldLabel htmlFor="form-register-password">
                    Password
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-register-password"
                    type="password"
                    aria-invalid={fieldState.invalid}
                    placeholder="Type in a secure password..."
                    autoComplete="off"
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
                  <FieldLabel htmlFor="form-register-confirmpw">
                    Repeat Password
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-register-confirmpw"
                    type="password"
                    aria-invalid={fieldState.invalid}
                    placeholder="Repeat the password..."
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <div className="flex flex-row justify-between">
              <Controller
                name="checkbox"
                control={form.control}
                render={({ field, fieldState }) => (
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="form-register-tos"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                    <label htmlFor="form-register-tos">
                      {/*TODO: LINK THIS TO TOS PAGE*/}I accept{" "}
                      <span className="text-decoration-line: underline">
                        Terms of Service*
                      </span>
                    </label>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </div>
                )}
              />
            </div>
          </FieldGroup>

          <DialogFooter className="flex-col-items-start sm:flex-col sm:items-start">
            <Field orientation="horizontal" className="flex justify-center">
              <Button type="submit" form="form-register">
                Create Account
              </Button>
            </Field>
            <Field orientation="horizontal" className="flex justify-center">
              <p>Already a user?</p>
            </Field>
            <Field orientation="horizontal" className="flex justify-center">
              <Button
                variant="link"
                className="cursor-pointer text-primary-foreground underline"
                onClick={() => {
                  onSwitchAuthFormAction("login")
                }}
              >
                Sign In
              </Button>
            </Field>

            <Field className="text-center">
              {submitError && <FieldError>{submitError}</FieldError>}
            </Field>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
