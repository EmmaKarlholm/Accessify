"use client"

import React from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Tooltip } from "@/components/ui/tooltip"

const steps = [
  { cellindex: 0, label: "Scanning Website..." },
  { cellindex: 1, label: "Analyzing Code..." },
  { cellindex: 2, label: "Verifying Compliance..." },
  { cellindex: 3, label: "Comparing Contrast..." },
  { cellindex: 4, label: "Creating Summary..." },
]

export default function LoadingAnimation({
  currentstep = 0,
}: {
  currentstep: number
}) {
  const safeStep = Math.min(Math.max(0, currentstep), steps.length - 1)

  const totalCells = Array.from({ length: 5 }, (_, i) => i)
  const activeCellIndex = steps[safeStep].cellindex
  const router = useRouter()
  const tooltipText =
    "You can safely navigate away from this page while the scan runs in the background."

  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-8">
      <h1 className="mb-8 text-2xl -translate-y-3 font-bold text-text-black">
        Accessifying...
      </h1>
      <div className="grid grid-cols-5 gap-x-8 gap-y-12">
        {totalCells.map(cellIndex => {
          const isActive = cellIndex === activeCellIndex
          const stepInfo = steps.find(step => step.cellindex === cellIndex)
          return (
            <div
              key={cellIndex}
              className="relative flex h-20 w-20 flex-col items-center justify-center"
            >
              <div className="absolute inset-0 z-0 flex items-center justify-center">
                <img src="/images/loading/lilypad.png" alt="lily pad" />
              </div>

              {isActive && (
                <div className="relative z-10 flex flex-col items-center">
                  <img
                    className="relative -top-4 h-16 w-16 animate-bounce"
                    src="/images/loading/frog.png"
                    alt="frog"
                  />

                  {stepInfo && (
                    <span className="absolute -bottom-4 text-xs font-semibold whitespace-nowrap">
                      {stepInfo.label}
                    </span>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-12 flex max-w-85 items-center gap-2 text-center text-sm leading-relaxed font-medium text-text-dark">
        <Tooltip text={tooltipText}></Tooltip>
        <p>{tooltipText}</p>
      </div>

      <Button
        variant="outline"
        className="mt-6 rounded-full bg-ui-moss-green hover:bg-btn-primary-hover active:bg-btn-primary-pressed"
        onClick={() => router.push("/dashboard")}
      >
        Minimize Scan
      </Button>
    </div>
  )
}
