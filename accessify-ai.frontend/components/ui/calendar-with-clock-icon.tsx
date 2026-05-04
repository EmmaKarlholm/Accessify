import { CalendarDays, Clock } from "lucide-react"

export function CalendarWithClockIcon() {
  return (
    <div className="relative h-6 w-6">
      <CalendarDays className="h-6 w-6" />
      <Clock
        className="absolute right-0 -bottom-0.5 h-3 w-3 rounded-full bg-white text-black"
        strokeWidth={3}
      />
    </div>
  )
}
