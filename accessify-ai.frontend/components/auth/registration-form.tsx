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
import { DialogHeader, DialogTitle } from "../ui/dialog"
import { CreateUserRequest } from "@/lib/api/generated/models"
import { registrationAction } from "@/app/actions/auth"
import { toast } from "sonner"
import { TosAndGdprModal } from "../ui/tos-gdpr-modal"
import { Spinner } from "../ui/spinner"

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

    checkbox: z.boolean().refine(value => value === true, {
      error: "You must accept the Terms of Service",
    }),
  })
  .refine(data => data.password === data.confirmPassword, {
    error: "Passwords do not match.",
    path: ["confirmPassword"],
  })

type RegistrationFormProps = {
  switchToLoginAction: () => void
}

export function RegistrationForm({
  switchToLoginAction,
}: RegistrationFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [tosOpen, setTosOpen] = useState(false)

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
    setIsLoading(true)

    const newUser: CreateUserRequest = {
      username: data.username,
      name: data.fullname,
      email: data.email,
      password: data.password,
    }

    const result = await registrationAction(newUser)

    if (!result.success) {
      result.identityErrors?.map(error => {
        toast.error(`Error: ${error.code}`, { description: error.description })
      })
      setIsLoading(false)
      return
    }

    toast.success("Account Created. Logging in...")
    router.push("/dashboard")
    router.refresh()
    setIsLoading(false)
  }

  return (
    <form id="form-register" onSubmit={form.handleSubmit(onSubmit)}>
      <DialogHeader>
        <DialogTitle className="text-center text-2xl font-bold">
          Create an Accessify account
        </DialogTitle>
      </DialogHeader>

      <FieldGroup className="mt-10">
        <Controller
          name="username"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-register-username">Username</FieldLabel>
              <Input
                {...field}
                id="form-register-username"
                aria-invalid={fieldState.invalid}
                placeholder="Type in a username..."
                autoComplete="off"
                className="py-6 text-lg"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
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
                className="py-6 text-lg"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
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
              <FieldLabel htmlFor="form-register-password">Password</FieldLabel>
              <Input
                {...field}
                id="form-register-password"
                type="password"
                aria-invalid={fieldState.invalid}
                placeholder="Type in a secure password..."
                autoComplete="off"
                className="py-6 text-lg"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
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
                className="py-6 text-lg"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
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
                <span className="text-text-black">
                  I accept Accessify{" "}
                  <Button
                    type="button"
                    variant="link"
                    onClick={() => setTosOpen(true)}
                    className="h-auto cursor-pointer p-0 text-text-black underline"
                  >
                    Terms of Service*
                  </Button>
                </span>
              </label>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </div>
          )}
        />
        <TosAndGdprModal open={tosOpen} onOpenChange={setTosOpen} />
      </FieldGroup>
      <div className="mt-12 flex flex-col justify-center">
        <Button
          disabled={isLoading}
          className="mx-auto mt-5 min-w-48 rounded-3xl bg-ui-moss-green py-5 text-xl hover:bg-btn-primary-hover active:bg-btn-primary-pressed"
          type="submit"
          size="lg"
          form="form-register"
        >
          Create Account
          {isLoading && <Spinner data-icon="inline-end" className="size-6" />}
        </Button>
        <div className="mt-5 text-center">
          <p>Already a user?</p>
          <Button
            variant="link"
            className="cursor-pointer text-text-black underline"
            onClick={() => {
              switchToLoginAction()
            }}
          >
            Sign In
          </Button>
        </div>
      </div>
    </form>
  )
}
