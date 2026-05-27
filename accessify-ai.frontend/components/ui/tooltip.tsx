"use client"

import { useState } from "react"
import { Info } from "lucide-react"

export function Tooltip({ text }: {
    text: string
}) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <span className="group relative inline-flex items-center">
      <Info
        className="h-6 w-6 cursor-pointer fill-brand-accent text-brand-accent-foreground"
        onClick={() => setIsOpen(!isOpen)}
      />
      <span className={`absolute top-1/2 left-full z-10 ml-2 w-48 -translate-y-1/2 rounded-xl bg-black p-3 text-center text-xs font-normal text-white ${
        isOpen ? "visible" : "invisible group-hover:visible"
      }`}>
        {text}
      </span>
    </span>
  )
}