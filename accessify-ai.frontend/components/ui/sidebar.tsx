import Link from "next/link"
import { cn } from "@/lib/utils"

export interface SidebarItem {
  name: string
  href: string
  icon?: React.ComponentType<{ className?: string }>
  active?: boolean
}

interface SidebarProps {
  items: SidebarItem[]
}

export function Sidebar({ items }: SidebarProps) {
  return (
    <nav className="h-full space-y-2">
      <div className="mb-4 px-2 text-xs font-bold tracking-wider text-muted-foreground uppercase">
        Menu
      </div>
      <ul className="space-y-1">
        {items.map((item, index) => (
          <li key={index}>
            <Link
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                item.active
                  ? "bg-secondary font-semibold text-secondary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {item.icon && <item.icon className="h-4 w-4" />}
              <span>{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
