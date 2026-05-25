"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"

import { Button } from "../ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "../ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

import { CreateWebsiteAction } from "@/app/actions/website"
import { CreateWebsiteFormValues, createWebsiteSchema } from "@/lib/schemas"
import { Spinner } from "../ui/spinner"

export function CreateWebsiteForm({
  open,
  onOpenChangeAction,
}: {
  open: boolean
  onOpenChangeAction: (open: boolean) => void
}) {
  const [isLoading, setIsLoading] = React.useState(false)

  const form = useForm<CreateWebsiteFormValues>({
    resolver: zodResolver(createWebsiteSchema),
    defaultValues: {
      Title: "",
      BaseURL: "",
    },
  })

  async function onSubmit(formData: CreateWebsiteFormValues) {
    setIsLoading(true)

    const result = await CreateWebsiteAction(formData)

    if (result && !result.success) {
      if (result.type === "RATE_LIMIT") {
        toast.error(result.message)
      } else {
        form.setError("BaseURL", {
          type: "server",
          message: result.message,
        })
      }

      setIsLoading(false)

      return
    }

    toast.success("The website has been added to your dashboard!")
    onOpenChangeAction(false)
    setIsLoading(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChangeAction}>
      <form id="form-create-website" onSubmit={form.handleSubmit(onSubmit)}>
        <DialogContent onInteractOutside={e => e.preventDefault()}>
          <DialogHeader>
            <DialogTitle className="text-center text-2xl font-bold">
              Add a website to Accessify
            </DialogTitle>
            <DialogDescription className="text-center">
              <span className="font-bold">Accessify</span> allows you to add up
              to 50 websites.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Controller
              name="Title"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-website-title">
                    Website Title
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-website-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="e.g. My book blog"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="BaseURL"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-website-url">
                    Website URL
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-website-url"
                    aria-invalid={fieldState.invalid}
                    placeholder="e.g. myblog.com"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <DialogFooter>
            <Field
              orientation="horizontal"
              className="flex w-full flex-col justify-center gap-0"
            >
              <Button
                disabled={isLoading}
                type="submit"
                form="form-create-website"
                className="min-w-48 rounded-2xl bg-ui-moss-green hover:bg-btn-primary-hover active:bg-btn-primary-pressed"
              >
                {isLoading ? "Working on it..." : "Add website"}
                {isLoading && (
                  <Spinner data-icon="inline-end" className="size-6" />
                )}
              </Button>
            </Field>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
