import { Pencil } from "lucide-react"
import { cn } from "@/lib/utils"

interface EditToggleButtonProps {
  unlocked?: boolean
  onClick: () => void
  label: string
  isPassword?: boolean
}

export function EditToggleButton({
  unlocked = false,
  onClick,
  label,
  isPassword = false,
}: EditToggleButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors",
        "bg-[rgb(143,188,143)] hover:bg-[rgb(125,170,125)]",
        isPassword && unlocked && "ring-2 ring-slate-900"
      )}
      aria-label={unlocked ? `Stop editing ${label}` : `Edit ${label}`}
    >
      <Pencil className="h-4 w-4 text-slate-900" />
    </button>
  )
}
