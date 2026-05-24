"use client"

import { Button } from "@/components/ui/button"

type WebsiteCardDeleteProps = {
  currentTitle: string
  onConfirm: () => void
  onCancel: () => void
}

export function WebsiteCardDelete({
  currentTitle,
  onConfirm,
  onCancel,
}: WebsiteCardDeleteProps) {
  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center rounded-xl bg-card px-6 text-center">
      <p className="text-lg font-bold">Remove {currentTitle}?</p>
      <p className="mt-3 text-sm text-muted-foreground">
        This action will delete all data <strong>Accessify</strong> has stored
        about your website, as well as any code generated. Are you sure?
      </p>
      <div className="mt-6 flex gap-2">
        <Button
          variant="destructive"
          className="rounded-full bg-ui-error px-6 text-ui-white hover:bg-btn-cancel-hover active:bg-btn-cancel-pressed"
          onClick={onConfirm}
        >
          Delete
        </Button>
        <Button
          variant="outline"
          className="rounded-full bg-brand-primary px-6 hover:bg-btn-secondary-hover active:bg-btn-secondary-pressed"
          onClick={onCancel}
        >
          Cancel
        </Button>
      </div>
    </div>
  )
}
