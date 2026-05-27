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
import { Tooltip } from "../ui/tooltip"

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
    error:
      "The passwords you provided do not match. Ensure they are identical and try again",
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
        <DialogTitle className="mt-5 text-center text-[21px] font-bold md:text-2xl">
          Create an Accessify account
        </DialogTitle>
      </DialogHeader>

      <FieldGroup className="mt-4 gap-2">
        <Controller
          name="username"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel
                htmlFor="form-register-username"
                className="text-xs md:text-sm"
              >
                Username<span className="-ml-2 text-issue-critical">*</span>
              </FieldLabel>
              <Input
                {...field}
                id="form-register-username"
                aria-invalid={fieldState.invalid}
                placeholder="Type in a username..."
                autoComplete="off"
                className="rounded-none border border-text-black py-6 text-sm"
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
              <FieldLabel
                htmlFor="form-register-fullname"
                className="text-xs md:text-sm"
              >
                Full name<span className="-ml-2 text-issue-critical">*</span>
              </FieldLabel>
              <Input
                {...field}
                id="form-register-fullname"
                aria-invalid={fieldState.invalid}
                placeholder="Type in your full name..."
                autoComplete="off"
                className="rounded-none border border-text-black py-6 text-sm"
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
              <FieldLabel
                htmlFor="form-register-email"
                className="text-xs md:text-sm"
              >
                Email<span className="-ml-2 text-issue-critical">*</span>{" "}
                <Tooltip text="A valid email address is required, ensure it follows the following structure: name@domain.com" />
              </FieldLabel>
              <Input
                {...field}
                id="form-register-email"
                aria-invalid={fieldState.invalid}
                placeholder="Type in an email..."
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
                htmlFor="form-register-password"
                className="text-xs md:text-sm"
              >
                Password<span className="-ml-2 text-issue-critical">*</span>
                <Tooltip text="The password needs to fulfill the following requirements: 12-100 characters, and consist of uppercase letters, lowercase letters and numbers." />
              </FieldLabel>
              <Input
                {...field}
                id="form-register-password"
                type="password"
                aria-invalid={fieldState.invalid}
                placeholder="Type in a secure password..."
                autoComplete="off"
                className="rounded-none border border-text-black py-6 text-sm"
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
              <FieldLabel
                htmlFor="form-register-confirmpw"
                className="text-xs md:text-sm"
              >
                Repeat Password
                <span className="-ml-2 text-issue-critical">*</span>
              </FieldLabel>
              <Input
                {...field}
                id="form-register-confirmpw"
                type="password"
                aria-invalid={fieldState.invalid}
                placeholder="Repeat the password..."
                autoComplete="off"
                className="rounded-none border border-text-black py-6 text-sm"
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
                    className="h-auto cursor-pointer p-0 font-normal text-text-black underline"
                  >
                    Terms of Service
                    <span className="-ml-1.5 text-brand-kermit-green">*</span>
                  </Button>
                </span>
              </label>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </div>
          )}
        />
        <TosAndGdprModal open={tosOpen} onOpenChange={setTosOpen} />
      </FieldGroup>
      <div className="flex flex-col justify-center">
        <Button
          disabled={isLoading}
          className="mx-auto mt-5 min-w-48 rounded-3xl bg-ui-moss-green px-4 py-5 text-[17px] font-normal hover:bg-btn-primary-hover active:bg-btn-primary-pressed md:px-6 md:text-xl"
          type="submit"
          size="lg"
          form="form-register"
        >
          Create Account
          {isLoading && <Spinner data-icon="inline-end" className="size-6" />}
        </Button>
        <div className="mt-2 text-center *:text-xs *:md:text-sm">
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
        <div className="text-dark mt-4 hidden border border-brand-kermit-green bg-bg-anti-flash-white p-2.5 text-foreground md:-mx-15 md:block dark:border-brand-accent dark:bg-accent">
          <p>
            To protect your reports and keep your scans private, Accessify
            requires a free account before scanning a website. You stay in
            control of your data and can delete your account at any time.
          </p>
        </div>
      </div>
    </form>
  )
}
