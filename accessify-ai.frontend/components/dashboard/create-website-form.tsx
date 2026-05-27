"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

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
import { triggerRescan } from "@/app/actions/rescan"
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
  const [isPending, startTransition] = React.useTransition()
  const [errorDialogOpen, setErrorDialogOpen] = React.useState(false)
  const [errorDialogMessage, setErrorDialogMessage] = React.useState("")
  const [errorDialogSiteId, setErrorDialogSiteId] = React.useState<string | null>(null)
  const router = useRouter()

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
      if (result.type === "SCAN_START_FAILED" && result.siteId) {
        setErrorDialogMessage(result.message)
        setErrorDialogSiteId(result.siteId)
        setErrorDialogOpen(true)
        onOpenChangeAction(false)
        setIsLoading(false)
        return
      }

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
    <>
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
                  className="rounded-2xl bg-ui-moss-green px-6 hover:bg-btn-primary-hover active:bg-btn-primary-pressed"
                >
                  {isLoading ? "Working on it..." : "Add website"}
                </Button>
              </Field>
            </DialogFooter>
          </DialogContent>
        </form>
      </Dialog>

      <Dialog open={errorDialogOpen} onOpenChange={setErrorDialogOpen}>
        <DialogContent className="max-w-[560px] rounded-2xl py-6">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl font-bold">
              Error
            </DialogTitle>
            <DialogDescription className="text-center">
              {errorDialogMessage}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Field
              orientation="horizontal"
              className="flex w-full flex-col justify-center gap-3 sm:flex-row"
            >
              <Button
                disabled={isLoading || isPending || !errorDialogSiteId}
                type="button"
                className="rounded-2xl bg-ui-moss-green px-6 hover:bg-btn-primary-hover active:bg-btn-primary-pressed"
                onClick={() =>
                  startTransition(async () => {
                    if (!errorDialogSiteId) return
                    const result = await triggerRescan(errorDialogSiteId)
                    if (result?.success) {
                      setErrorDialogOpen(false)
                      router.push(`/accessibility-dashboard/${errorDialogSiteId}`)
                    } else if (result?.message) {
                      setErrorDialogMessage(result.message)
                    }
                  })
                }
              >
                Rescan
              </Button>
              <Button
                type="button"
                variant="outline"
                className="rounded-2xl bg-ui-white px-6"
                onClick={() => setErrorDialogOpen(false)}
              >
                Cancel
              </Button>
            </Field>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
