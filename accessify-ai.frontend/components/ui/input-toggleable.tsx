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
        "min-w-0 flex-1 rounded-none px-4 text-base outline-none transition-colors placeholder:text-muted-foreground",
        "h-12 py-3.5",
        !unlocked
          ? "border-transparent bg-transparent text-slate-700"
          : "border-transparent bg-white focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50",
        className
      )}
    />
  )
}