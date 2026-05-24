"use client"

import { Button } from "@/components/ui/button"
import { Pen, Trash2 } from "lucide-react"

type WebsiteCardDropdownProps = {
  onChangeName: () => void
  onDelete: () => void
}

export function WebsiteCardDropdown({
  onChangeName,
  onDelete,
}: WebsiteCardDropdownProps) {
  return (
    <div className="flex h-48 w-full flex-col items-center justify-center gap-3 pt-12">
      <Button
        variant="outline"
        className="w-48 gap-2 rounded-full bg-brand-accent text-ui-white hover:bg-btn-primary-2-hover active:bg-btn-primary-2-pressed"
        onClick={() => onChangeName()}
      >
        Change name <Pen />
      </Button>
      <Button
        variant="outline"
        className="w-48 gap-2 rounded-full bg-brand-accent text-ui-white hover:bg-btn-primary-2-hover active:bg-btn-primary-2-pressed"
        onClick={() => {
          onDelete()
        }}
      >
        Remove Website <Trash2 />
      </Button>
    </div>
  )
}
