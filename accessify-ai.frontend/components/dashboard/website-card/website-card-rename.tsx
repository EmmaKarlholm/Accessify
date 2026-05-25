"use client"

import { KeyboardEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type WebsiteCardRenameProps = {
  titleInputField: string
  onTitleChange: (value: string) => void
  onSave: () => void
  onCancel: () => void
  onKeyDown: (pressed: KeyboardEvent<HTMLInputElement>) => void
}

export function WebsiteCardRename({
  titleInputField,
  onTitleChange,
  onSave,
  onCancel,
  onKeyDown,
}: WebsiteCardRenameProps) {
  return (
    <div className="flex h-48 w-full flex-col items-center justify-center gap-4 px-6 pt-12">
      <p className="text-base font-semibold">Edit Name</p>
      <Input
        autoFocus
        value={titleInputField}
        onChange={t => onTitleChange(t.target.value)}
        onKeyDown={onKeyDown}
        placeholder="Website name"
        className="rounded-full text-center"
      />
      <div className="flex gap-2">
        <Button
          className="rounded-full bg-ui-moss-green px-6 hover:bg-btn-primary-hover active:bg-btn-primary-pressed"
          onClick={onSave}
        >
          Save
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
