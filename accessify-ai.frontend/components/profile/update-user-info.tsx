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
import { Info } from "lucide-react"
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
import { InputToggleable } from "@/components/ui/input-toggleable"
import { EditToggleButton } from "@/components/ui/edit-toggle-button"
import { Spinner } from "../ui/spinner"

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
    reValidateMode: "onSubmit",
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

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col gap-1"
    >
      <FieldGroup className="flex flex-col gap-8">
        {simpleFields.map(({ name, label, placeholder, tooltip }) => (
          <Controller
            key={name}
            name={name}
            control={form.control}
            render={({ field, fieldState }) => (
              <Field
                data-invalid={fieldState.invalid}
                className="flex flex-col gap-2"
              >
                <FieldLabel className="text-base font-bold">
                  <span className="flex items-center gap-1.5">
                    {label}
                    {tooltip && (
                      <span className="group relative inline-flex items-center">
                        <Info className="h-6 w-6 cursor-pointer fill-brand-accent text-white" />
                        <span className="invisible absolute top-1/2 left-full z-10 ml-2 w-48 -translate-y-1/2 rounded-xl bg-text-black p-3 text-center text-xs font-normal text-white group-hover:visible">
                          {tooltip}
                        </span>
                      </span>
                    )}
                  </span>
                </FieldLabel>
                <div className="flex w-full max-w-98.5 items-center gap-4">
                  <InputToggleable
                    {...field}
                    unlocked={editable[name]}
                    placeholder={placeholder}
                    autoComplete="off"
                  />
                  <EditToggleButton
                    unlocked={editable[name]}
                    onClick={() =>
                      setEditable(prev => ({ ...prev, [name]: !prev[name] }))
                    }
                    label={label}
                  />
                </div>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} className="mt-1.5" />
                )}
              </Field>
            )}
          />
        ))}

        <PasswordChange form={form} />
      </FieldGroup>

      <div className="flex justify-center pt-4">
        <Button
          disabled={isLoading}
          type="submit"
          className="h-10 min-w-48 rounded-full bg-ui-moss-green py-1.25 font-semibold text-text-dark hover:bg-btn-primary-hover active:bg-btn-primary-pressed"
        >
          {isLoading ? "Saving…" : "Save Changes"}
          {isLoading && <Spinner data-icon="inline-end" className="size-6" />}
        </Button>
      </div>
    </form>
  )
}
