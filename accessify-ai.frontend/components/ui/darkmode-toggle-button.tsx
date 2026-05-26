"use client"

import { Sun, Moon } from "lucide-react"
import { useTheme } from "next-themes"

export default function DarkmodeToggleButton() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle dark mode"
      className="relative inline-flex h-10 w-18 items-center rounded-full border-2 border-brand-accent bg-ui-disable p-1 transition-colors duration-300 dark:border-white dark:bg-pie-olive"
    >
      <span className="flex h-8 w-8 translate-x-0 items-center justify-center rounded-full bg-ui-white shadow-sm transition-transform duration-300 dark:translate-x-7.5 dark:bg-white">
        <Sun size={25} className="block text-brand-accent dark:hidden" />
        <Moon
          size={30}
          className="hidden fill-brand-primary text-brand-primary dark:block"
        />
      </span>
    </button>
  )
}