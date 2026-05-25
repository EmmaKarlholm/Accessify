"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

type CardState =
  | "presentationState"
  | "dropdownClicked"
  | "changeNameClicked"
  | "deleteSiteClicked"
  | "scanningState"
  | "completeScanState"

type WebsiteCardScanningProps = {
  cardState: CardState
  baseUrl: string
  guid: string
  scanProgress: number
}

export function WebsiteCardScanning({
  cardState,
  baseUrl,
  guid,
  scanProgress,
}: WebsiteCardScanningProps) {
  const justFinished = cardState === "completeScanState"
  let progressVariable
  let statusTextVariable
  if (justFinished) {
    progressVariable = 100
    statusTextVariable = "Scan Complete!"
  } else {
    progressVariable = scanProgress
    statusTextVariable = "Scanning website"
  }
  const progress = progressVariable
  const statusText = statusTextVariable

  return (
    <Card className="group relative flex h-115.25 w-68 flex-col rounded-xl pt-0">
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
        <div className="space-y-1">
          <p
            className={justFinished ? "text-lg font-bold" : "text-sm font-bold"}
          >
            {statusText}
          </p>
          <p className="text-sm text-black">{baseUrl}</p>
        </div>

        <div className="w-full">
          <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-brand-kermit-green"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-1 text-sm font-medium">{progress}%</p>
        </div>

        <Button
          className="rounded-full bg-ui-moss-green px-8 hover:bg-btn-primary-hover active:bg-btn-primary-pressed"
          asChild
        >
          <Link href={`/accessibility-dashboard/${guid}`}>View</Link>
        </Button>
      </div>
    </Card>
  )
}
