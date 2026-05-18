  "use client"

  import { useState } from "react"
  import { zodResolver } from "@hookform/resolvers/zod"
  import { Controller, useForm } from "react-hook-form"
  import { toast } from "sonner"

  import {
    requestAccountDeletionSchema,
    RequestAccountDeletionFormValues,
  } from "@/lib/schemas"

  import { requestDeletionAction } from "@/app/actions/auth"

  import { Button } from "@/components/ui/button"
  import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
  } from "@/components/ui/field"
  import { Input } from "@/components/ui/input"
  import { DialogHeader, DialogTitle } from "../ui/dialog"

  type RequestDeletionFormProps = {
    closeModalAction: () => void
  }

  export function RequestAccountDeletionForm({
    closeModalAction,
  }: RequestDeletionFormProps) {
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
        closeModalAction()
      } catch {
        toast.error("Something went wrong verifying your password.")
      } finally {
        setIsLoading(false)
      }
    }

    // TODO: Add color variables instead of hardcoded once in the entire return statement
    return (
      <form id="form-delete-account" onSubmit={form.handleSubmit(onSubmit)}>
        <DialogHeader>
          <DialogTitle className="text-center text-2xl text-ui-error">
            Delete Account
          </DialogTitle>
          <p className="mt-2 px-4 text-center text-sm text-text-black">
            This action will permanently delete your personal data. Confirm your
            password to receive a deletion link.
          </p>
        </DialogHeader>

        <FieldGroup className="mt-10">
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="form-delete-password">Password</FieldLabel>
                <Input
                  {...field}
                  id="form-delete-password"
                  type="password"
                  aria-invalid={fieldState.invalid}
                  placeholder="Type in your current password..."
                  autoComplete="off"
                  className="py-6 text-lg"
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
                <FieldLabel htmlFor="form-delete-confirmpw">
                  Repeat Password
                </FieldLabel>
                <Input
                  {...field}
                  id="form-delete-confirmpw"
                  type="password"
                  aria-invalid={fieldState.invalid}
                  placeholder="Repeat the password..."
                  autoComplete="off"
                  className="py-6 text-lg"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>

        <div className="mt-12 flex flex-col justify-center">
          <Button
            disabled={isLoading}
            variant="destructive"
            className="mx-auto mt-5 w-full rounded-3xl px-4 py-5 text-xl"
            type="submit"
            size="lg"
            form="form-delete-account"
          >
            Send Deletion Link
          </Button>

          <div className="mt-5 text-center">
            <Button
              variant="link"
              className="cursor-pointer text-brand-accent underline"
              onClick={e => {
                e.preventDefault()
                closeModalAction()
              }}
            >
              Cancel
            </Button>
          </div>
        </div>
      </form>
    )
  }
