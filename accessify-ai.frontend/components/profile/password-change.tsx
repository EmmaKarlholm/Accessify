"use client"

import { useState } from "react"
import { UseFormReturn } from "react-hook-form"
import { Controller } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Pencil, PencilOff } from "lucide-react"
import { FormValues } from "@/components/profile/update-user-info-schema"

interface PasswordChangeProps {
  form: UseFormReturn<FormValues>
  pencilClass: (unlocked: boolean) => string
  inputClass: (unlocked: boolean) => string
}

export function PasswordChange({
  form,
  pencilClass,
  inputClass,
}: PasswordChangeProps) {
  const [passwordLocked, setPasswordLocked] = useState(true)

  const lockPassword = () => {
    setPasswordLocked(true)
    form.setValue("password", "")
    form.setValue("currentPassword", "")
    form.setValue("confirmPassword", "")
    form.clearErrors(["password", "currentPassword", "confirmPassword"])
  }

  if (passwordLocked) {
    return (
      <Field className="py-5">
        <FieldLabel className="mb-3 text-base font-bold text-slate-900">
          Password
        </FieldLabel>
        <div className="flex items-center gap-3">
          <Input
            disabled
            placeholder="••••••••••••••"
            className={inputClass(false)}
          />
          <button
            type="button"
            onClick={() => setPasswordLocked(false)}
            className={pencilClass(false)}
            aria-label="Edit password"
          >
            <Pencil className="h-4 w-4" />
          </button>
        </div>
      </Field>
    )
  }

  return (
    <>
      <Controller
        name="currentPassword"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field
            data-invalid={fieldState.invalid}
            className="border-b border-slate-100 py-5"
          >
            <FieldLabel className="mb-3 text-base font-bold text-slate-900">
              Current Password
            </FieldLabel>
            <div className="flex items-center gap-3">
              <Input
                {...field}
                type="password"
                placeholder="Enter your current password"
                autoComplete="current-password"
                className={inputClass(true)}
              />
              <button
                type="button"
                onClick={lockPassword}
                className={pencilClass(true)}
                aria-label="Stop editing password"
              >
                <PencilOff className="h-4 w-4" />
              </button>
            </div>
            {fieldState.invalid && (
              <FieldError errors={[fieldState.error]} className="mt-1.5" />
            )}
          </Field>
        )}
      />

      <Controller
        name="password"
        control={form.control}
        render={({ field }) => (
          <Field className="border-b border-slate-100 py-5">
            <FieldLabel className="mb-3 text-base font-bold text-slate-900">
              New Password
            </FieldLabel>
            <div className="flex items-center gap-3">
              <Input
                {...field}
                type="password"
                placeholder="Enter a new password"
                autoComplete="new-password"
                className={inputClass(true)}
              />
            </div>
          </Field>
        )}
      />

      <Controller
        name="confirmPassword"
        control={form.control}
        render={({ field, fieldState }) => {
          const passwordError = form.formState.errors.password
          const confirmError = fieldState.error
          const combinedErrors = [passwordError, confirmError].filter(Boolean)
          const isInvalid = combinedErrors.length > 0

          return (
            <Field data-invalid={isInvalid} className="py-5">
              <FieldLabel className="mb-3 text-base font-bold text-slate-900">
                Confirm New Password
              </FieldLabel>
              <div className="flex items-center gap-3">
                <Input
                  {...field}
                  type="password"
                  placeholder="Repeat new password"
                  autoComplete="new-password"
                  className={inputClass(true)}
                />
              </div>
              {isInvalid && (
                <FieldError errors={combinedErrors} className="mt-1.5" />
              )}
            </Field>
          )
        }}
      />
    </>
  )
}
