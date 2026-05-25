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
        "flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors",
        "bg-ui-moss-green hover:bg-btn-primary-hover active:bg-btn-primary-pressed",
        isPassword && unlocked && "ring-2"
      )}
      aria-label={unlocked ? `Stop editing ${label}` : `Edit ${label}`}
    >
      <Pencil className="h-5 w-5" />
    </button>
  )
}
