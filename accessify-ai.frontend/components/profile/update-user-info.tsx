"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Info, Pencil, PencilOff } from "lucide-react"
import { updateEmail } from "@/app/actions/update-email"
import { updateFullname } from "@/app/actions/update-fullname"
import { updateUsername } from "@/app/actions/update-username"
import { updatePassword } from "@/app/actions/update-password"
import {
  formSchema,
  FormValues,
  simpleFields,
} from "@/components/profile/update-user-info-schema"
import { PasswordChange } from "@/components/profile/password-change"

interface UpdateUserInfoFormProps {
  prefilledData: { username: string; fullname: string; email: string }
}

export function UpdateUserInfoForm({ prefilledData }: UpdateUserInfoFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [editable, setEditable] = useState({
    username: false,
    fullname: false,
    email: false,
  })
  const router = useRouter()

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ...prefilledData,
      password: "",
      currentPassword: "",
      confirmPassword: "",
    },
  })

  const bringFluentValidationErrors = (
    errors: Record<string, string[]>,
    defaultMessage: string
  ) => {
    const allowedFields = new Set([
      "username",
      "fullname",
      "email",
      "currentpassword",
      "password",
      "confirmpassword",
    ])
    let handled = false
    Object.entries(errors).forEach(([key, messages]) => {
      const fieldName = key.toLowerCase() as keyof FormValues
      if (allowedFields.has(fieldName)) {
        form.setError(fieldName, { type: "server", message: messages[0] })
        handled = true
      }
    })
    if (!handled) toast.error(defaultMessage)
  }

  async function onSubmit(values: FormValues) {
    const hasChanges =
      values.username !== prefilledData.username ||
      values.fullname !== prefilledData.fullname ||
      values.email !== prefilledData.email ||
      values.password !== ""

    if (!hasChanges) {
      toast.info("No changes to save.")
      return
    }

    setIsLoading(true)
    try {
      if (values.username !== prefilledData.username) {
        const result = await updateUsername(values.username)
        if (!result.success) {
          if (result.validationErrors) {
            bringFluentValidationErrors(
              result.validationErrors,
              "Username error"
            )
          } else {
            toast.error(result.message || "Failed to update username")
          }
          return
        }
      }

      if (values.fullname !== prefilledData.fullname) {
        const result = await updateFullname(values.fullname)
        if (!result.success) {
          if (result.validationErrors) {
            bringFluentValidationErrors(result.validationErrors, "Invalid name")
          } else {
            toast.error(result.message || "Failed to update name")
          }
          return
        }
      }

      if (values.email !== prefilledData.email) {
        const result = await updateEmail(values.email)
        if (!result.success) {
          if (result.validationErrors) {
            bringFluentValidationErrors(result.validationErrors, "Email error")
          } else {
            toast.error(result.message || "Failed to update email")
          }
          return
        }
      }

      if (values.password !== "") {
        const result = await updatePassword(
          values.currentPassword,
          values.password
        )
        if (!result.success) {
          if (result.validationErrors) {
            bringFluentValidationErrors(
              result.validationErrors,
              "Password error"
            )
          } else {
            toast.error(result.message || "Failed to update password")
          }
          return
        }
      }

      toast.success("Your profile has been updated.")
      router.refresh()
    } catch {
      toast.error("Connection error")
    } finally {
      setIsLoading(false)
    }
  }

  const pencilClass = (unlocked: boolean) =>
    `flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
      unlocked
        ? "bg-slate-200 text-slate-600 hover:bg-slate-300"
        : "bg-[rgb(143,188,143)] text-white hover:bg-[rgb(125,170,125)]"
    }`

  const inputClass = (unlocked: boolean) =>
    `h-10 flex-1 transition-colors ${
      !unlocked
        ? "border-transparent bg-[rgb(243,246,243)] text-slate-700 disabled:opacity-100"
        : "border-slate-300 bg-white"
    }`

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col gap-1"
    >
      <FieldGroup className="flex flex-col">
        {simpleFields.map(({ name, label, placeholder, tooltip }) => (
          <Controller
            key={name}
            name={name}
            control={form.control}
            render={({ field, fieldState }) => (
              <Field
                data-invalid={fieldState.invalid}
                className="border-b border-slate-100 py-5"
              >
                <FieldLabel className="mb-3 text-base font-bold text-slate-900">
                  {label}
                  {tooltip && (
                    <span className="group relative inline-flex items-center">
                      <Info className="h-4 w-4 cursor-pointer fill-slate-700 text-white" />

                      <span className="invisible absolute top-1/2 left-full z-10 ml-2 w-48 -translate-y-1/2 rounded-xl bg-slate-900 p-3 text-center text-xs font-normal text-white group-hover:visible">
                        {tooltip}
                      </span>
                    </span>
                  )}
                </FieldLabel>
                <div className="flex items-center gap-3">
                  <Input
                    {...field}
                    disabled={!editable[name]}
                    placeholder={placeholder}
                    autoComplete="off"
                    className={inputClass(editable[name])}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setEditable(prev => ({ ...prev, [name]: !prev[name] }))
                    }
                    className={pencilClass(editable[name])}
                    aria-label={
                      editable[name] ? `Stop editing ${label}` : `Edit ${label}`
                    }
                  >
                    {editable[name] ? (
                      <PencilOff className="h-4 w-4" />
                    ) : (
                      <Pencil className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} className="mt-1.5" />
                )}
              </Field>
            )}
          />
        ))}

        <PasswordChange
          form={form}
          pencilClass={pencilClass}
          inputClass={inputClass}
        />
      </FieldGroup>

      <div className="flex justify-end pt-4">
        <Button
          disabled={isLoading}
          type="submit"
          className="rounded-full bg-[rgb(143,188,143)] px-8 font-semibold text-slate-900 hover:bg-[rgb(125,170,125)]"
        >
          {isLoading ? "Saving…" : "Save Changes"}
        </Button>
      </div>
    </form>
  )
}
