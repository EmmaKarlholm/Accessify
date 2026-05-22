import { cn } from "@/lib/utils"

interface InputToggleableProps extends React.ComponentProps<"input"> {
  unlocked: boolean
}

export function InputToggleable({ unlocked, className, ...props }: InputToggleableProps) {
  return (
    <input
      {...props}
      disabled={!unlocked}
      className={cn(
        "min-w-0 flex-1 rounded-none px-4 text-base transition-colors outline-none",
        "h-12 py-3.5",
        !unlocked
          ? "border-transparent bg-transparent"
          : "border-transparent bg-white text-black focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50",
        className
      )}
    />
  )
}