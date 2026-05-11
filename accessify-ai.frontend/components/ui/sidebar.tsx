"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"
import Image from "next/image"
export interface SidebarChildItem {
  name: string
  href: string
  icon?: React.ComponentType<{ className?: string }>
  active?: boolean
}

export interface SidebarItem {
  name: string
  href: string
  icon?: React.ComponentType<{ className?: string }>
  active?: boolean
  children?: SidebarChildItem[]
}

interface SidebarProps {
  items: SidebarItem[]
  userName?: string
}

export function Sidebar({ items, userName = "Guest" }: SidebarProps) {
  const pathname = usePathname()
  return (
    <div className="h-full">
      <h2 className="mb-6 text-xl font-bold text-slate-800">
        Hello, {userName}
      </h2>

      <nav className="space-y-1">
        <ul className="space-y-2">
          {items.map((item, index) => {
            const isActive = item.children?.length
              ? pathname.startsWith(item.href)
              : pathname === item.href
            return (
              <li key={index}>
                <Link
                  href={item.href}
                  className={cn(
                    "group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                    isActive
                      ? "bg-[#DDECDD] text-green-900"
                      : "bg-[#F3F6F3] text-slate-600 hover:bg-[#E8ECE8] hover:text-slate-900"
                  )}
                >
                  <div className="flex items-center gap-3">
                    {item.icon && (
                      <item.icon
                        className={cn(
                          "h-5 w-5",
                          isActive ? "text-green-700" : "text-slate-400"
                        )}
                      />
                    )}
                    <span>{item.name}</span>
                  </div>

                  {isActive && (
                    <Image
                      src="/images/brand/sidebarfrog_icon.svg"
                      alt="frog icon"
                      width={28}
                      height={28}
                      className="translate-x-5 translate-y-3.5"
                    />
                  )}
                </Link>

                {item.children && item.children.length > 0 && isActive && (
                  <ul className="mt-1 space-y-1 pl-4">
                    {item.children.map((child, childIndex) => {
                      const isChildActive = pathname === child.href
                      return (
                        <li key={childIndex}>
                          <Link
                            href={child.href}
                            className={cn(
                              "flex items-center justify-between rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors",
                              isChildActive
                                ? "bg-[#DDECDD] text-green-900"
                                : "bg-[#F3F6F3] text-slate-600 hover:bg-[#E8ECE8] hover:text-slate-900"
                            )}
                          >
                            <div className="flex items-center gap-3">
                              {child.icon && (
                                <child.icon
                                  className={cn(
                                    "h-5 w-5",
                                    isChildActive
                                      ? "text-green-700"
                                      : "text-slate-400"
                                  )}
                                />
                              )}
                              {child.name}
                            </div>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
