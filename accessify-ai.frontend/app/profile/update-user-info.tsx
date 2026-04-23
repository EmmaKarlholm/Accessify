"use client"

import * as React from "react"
import * as z from "zod"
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
import { Pencil, PencilOff } from "lucide-react"
import { updateEmail } from "@/app/actions/update-email"
import { updateFullname } from "@/app/actions/update-fullname"
import { updateUsername } from "@/app/actions/update-username"

const formSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(50, "Username must be at most 50 characters"),
  fullname: z
    .string()
    .min(1, "Name must be at least 1 character")
    .max(100, "Name must be at most 100 characters"),
  email: z.email("Please input a valid email").min(1, "Email can't be blank"),
})

type FormValues = z.infer<typeof formSchema>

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

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: prefilledData,
  })

  const bringFluentValidationErrors = (
    errors: Record<string, string[]>,
    defaultMessage: string
  ) => {
    let handled = false

    Object.entries(errors).forEach(([key, messages]) => {
      const fieldName = key.toLowerCase() as keyof FormValues
      if (
        fieldName === "username" ||
        fieldName === "fullname" ||
        fieldName === "email"
      ) {
        form.setError(fieldName, {
          type: "server",
          message: messages[0],
        })
        handled = true
      }
    })

    if (!handled) {
      toast.error(defaultMessage)
    }
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)

    // Check if the data has been updated since it was initially prefilled,
    // and run server actions one by one to update data which has been updated.
    // If a single one fails, return early.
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
          setIsLoading(false)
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
          setIsLoading(false)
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
          setIsLoading(false)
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
    <>
      <div className="mx-auto flex w-full max-w-xl rounded-xl border bg-white/80 p-8 shadow-sm backdrop-blur">
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex w-full flex-col gap-6"
        >
          <div className="space-y-1 border-b pb-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              Account Settings
            </h2>
            <p className="text-sm text-muted-foreground">
              Update your personal information.
            </p>
          </div>

          <FieldGroup className="flex flex-col gap-5">
            <Controller
              name="username"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="space-y-2">
                  <FieldLabel className="text-sm font-medium">
                    Username
                  </FieldLabel>

                  <div className="flex items-center gap-2">
                    <Input
                      {...field}
                      disabled={!editable.username}
                      placeholder="New username"
                      autoComplete="off"
                      className={`h-10 ${
                        !editable.username
                          ? "h-10 disabled:bg-slate-100 disabled:opacity-70 disabled:text-slate-900"
                          : ""
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setEditable(toggle => ({
                          ...toggle,

                          username: !toggle.username,
                        }))
                      }
                      className="flex items-center gap-1 text-xs text-blue-600 hover:underline"
                    >
                      {editable.username ? (
                        <PencilOff className="h-3 w-3" />
                      ) : (
                        <Pencil className="h-3 w-3" />
                      )}
                    </button>
                  </div>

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
                <Field data-invalid={fieldState.invalid} className="space-y-2">
                  <FieldLabel className="text-sm font-medium">
                    Full Name
                  </FieldLabel>

                  <div className="flex items-center gap-2">
                    <Input
                      {...field}
                      disabled={!editable.fullname}
                      placeholder="What is your name?"
                      autoComplete="off"
                      className={`h-10 ${
                        !editable.fullname
                          ? "cursor-not-allowed bg-slate-100 opacity-70"
                          : ""
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setEditable(toggle => ({
                          ...toggle,

                          fullname: !toggle.fullname,
                        }))
                      }
                      className="flex items-center gap-1 text-xs text-blue-600 hover:underline"
                    >
                      {editable.fullname ? (
                        <PencilOff className="h-3 w-3" />
                      ) : (
                        <Pencil className="h-3 w-3" />
                      )}
                    </button>
                  </div>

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
                <Field data-invalid={fieldState.invalid} className="space-y-2">
                  <FieldLabel className="text-sm font-medium">Email</FieldLabel>

                  <div className="flex items-center gap-2">
                    <Input
                      {...field}
                      disabled={!editable.email}
                      placeholder="New email address"
                      autoComplete="off"
                      className={`h-10 ${
                        !editable.email
                          ? "cursor-not-allowed bg-slate-100 opacity-70"
                          : ""
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setEditable(toggle => ({
                          ...toggle,

                          email: !toggle.email,
                        }))
                      }
                      className="flex items-center gap-1 text-xs text-blue-600 hover:underline"
                    >
                      {editable.email ? (
                        <PencilOff className="h-3 w-3" />
                      ) : (
                        <Pencil className="h-3 w-3" />
                      )}
                    </button>
                  </div>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          {/* Save Changes Button */}
          <div className="flex justify-end pt-2">
            <Button disabled={isLoading} type="submit" className="min-w-40">
              {isLoading ? "Saving..." : "Update Information"}
            </Button>
          </div>
        </form>
      </div>
    </>
  )
}
