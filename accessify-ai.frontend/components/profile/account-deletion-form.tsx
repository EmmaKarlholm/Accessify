"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup } from "@/components/ui/field"
import { InputToggleable } from "@/components/ui/input-toggleable"
import { requestDeletionAction } from "@/app/actions/auth"
import {
  requestAccountDeletionSchema,
  RequestAccountDeletionFormValues,
} from "@/lib/schemas"
import { Spinner } from "../ui/spinner"

interface AccountDeletionFormProps {
  email: string
}

export function AccountDeletionForm({ email }: AccountDeletionFormProps) {
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<RequestAccountDeletionFormValues>({
    resolver: zodResolver(requestAccountDeletionSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  })

  async function onSubmit(data: RequestAccountDeletionFormValues) {
    form.clearErrors()
    setIsLoading(true)
    try {
      const result = await requestDeletionAction({ password: data.password })
      if (!result.success) {
        toast.error(result.message || "Failed to verify password.")
        return
      }
      toast.success("Deletion link sent. Please check your email.")
    } catch {
      toast.error("Something went wrong verifying your password.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form
      onSubmit={e => {
        // Mirror password into confirmPassword before validation runs
        form.setValue("confirmPassword", form.getValues("password"))
        form.handleSubmit(onSubmit)(e)
      }}
      className="flex flex-col items-center gap-6 py-6 text-center"
    >
      <div className="flex flex-col gap-3">
        <p className="max-w-lg text-sm leading-relaxed">
          Deletion of your account associated with{" "}
          <span className="font-bold">{email}</span> will also remove all the
          analytics, data and scans saved.
        </p>
        <p className="max-w-lg text-sm leading-relaxed">
          If you want to proceed, please enter your password and then click
          &ldquo;Delete Account.&rdquo;
        </p>
      </div>

      <FieldGroup className="w-full max-w-55">
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <InputToggleable
                {...field}
                unlocked={true}
                type="password"
                placeholder="Password"
                autoComplete="current-password"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      <div className="flex gap-3">
        <Button
          type="submit"
          disabled={isLoading}
          className="rounded-full bg-ui-error px-4 font-semibold text-ui-white hover:bg-btn-cancel-hover active:bg-btn-cancel-pressed"
        >
          {isLoading ? "Sending…" : "Delete Account"}
          {isLoading && <Spinner data-icon="inline-end" className="ml-2" />}
        </Button>
        <Button
          asChild
          variant="outline"
          className="rounded-full border border-brand-accent bg-brand-primary px-4 hover:bg-btn-secondary-hover active:bg-btn-secondary-pressed"
        >
          <Link href="/profile">Cancel</Link>
        </Button>
      </div>
    </form>
  )
}
