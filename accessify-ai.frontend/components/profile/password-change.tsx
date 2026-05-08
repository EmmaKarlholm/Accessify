"use client"

import { useState } from "react"
import { UseFormReturn } from "react-hook-form"
import { Controller } from "react-hook-form"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Info } from "lucide-react"
import { FormValues } from "@/components/profile/update-user-info-schema"
import { InputToggleable } from "@/components/ui/input-toggleable"
import { EditToggleButton } from "@/components/ui/edit-toggle-button"

interface PasswordChangeProps {
  form: UseFormReturn<FormValues>
}

export function PasswordChange({ form }: PasswordChangeProps) {
  const [passwordLocked, setPasswordLocked] = useState(true)

  const lockPassword = () => {
    setPasswordLocked(true)
    form.setValue("password", "")
    form.setValue("currentPassword", "")
    form.setValue("confirmPassword", "")
    form.clearErrors(["password", "currentPassword", "confirmPassword"])
  }

  const passwordTooltip =
    "The password needs to fulfill the following requirements: 12-100 characters, and consist of uppercase letters, lowercase letters and numbers."

  if (passwordLocked) {
    return (
      <Field className="flex flex-col gap-2">
        <FieldLabel className="text-base font-bold text-slate-900">
          <span className="flex items-center gap-1.5">
            Password
            <span className="group relative inline-flex items-center">
              <Info className="h-4 w-4 cursor-pointer fill-slate-700 text-white" />
              <span className="invisible absolute top-1/2 left-full z-10 ml-2 w-48 -translate-y-1/2 rounded-xl bg-slate-900 p-3 text-center text-xs font-normal text-white group-hover:visible">
                {passwordTooltip}
              </span>
            </span>
          </span>
        </FieldLabel>
        <div className="flex w-full max-w-98.5 items-center gap-4">
          <InputToggleable unlocked={false} placeholder="••••••••••••••" />
          <EditToggleButton
            unlocked={false}
            onClick={() => setPasswordLocked(false)}
            isPassword
            label="Password"
          />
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
            className="flex flex-col gap-2"
          >
            <FieldLabel className="text-base font-bold text-slate-900">
              Current Password
            </FieldLabel>
            <div className="flex w-full max-w-98.5 items-center gap-4">
              <InputToggleable
                {...field}
                unlocked={true}
                type="password"
                placeholder="Enter your current password"
                autoComplete="current-password"
              />
              <EditToggleButton
                unlocked={true}
                onClick={lockPassword}
                label="Password"
                isPassword
              />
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
          <Field className="flex flex-col gap-2">
            <FieldLabel className="text-base font-bold text-slate-900">
              <span className="flex items-center gap-1.5">
                New Password
                <span className="group relative inline-flex items-center">
                  <Info className="h-4 w-4 cursor-pointer fill-slate-700 text-white" />
                  <span className="invisible absolute top-1/2 left-full z-10 ml-2 w-48 -translate-y-1/2 rounded-xl bg-slate-900 p-3 text-center text-xs font-normal text-white group-hover:visible">
                    {passwordTooltip}
                  </span>
                </span>
              </span>
            </FieldLabel>
            <div className="flex w-full max-w-98.5 items-center gap-4">
              <InputToggleable
                {...field}
                unlocked={true}
                type="password"
                placeholder="Enter a new password"
                autoComplete="new-password"
              />
              <div className="h-10 w-10 shrink-0" />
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
            <Field data-invalid={isInvalid} className="flex flex-col gap-2">
              <FieldLabel className="text-base font-bold text-slate-900">
                <span className="flex items-center gap-1.5">
                  Confirm New Password
                  <span className="group relative inline-flex items-center">
                    <Info className="h-4 w-4 cursor-pointer fill-slate-700 text-white" />
                    <span className="invisible absolute top-1/2 left-full z-10 ml-2 w-48 -translate-y-1/2 rounded-xl bg-slate-900 p-3 text-center text-xs font-normal text-white group-hover:visible">
                      {passwordTooltip}
                    </span>
                  </span>
                </span>
              </FieldLabel>
              <div className="flex w-full max-w-98.5 items-center gap-4">
                <InputToggleable
                  {...field}
                  unlocked={true}
                  type="password"
                  placeholder="Repeat new password"
                  autoComplete="new-password"
                />
                <div className="h-10 w-10 shrink-0" />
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
