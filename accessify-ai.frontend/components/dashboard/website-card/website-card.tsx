"use client"

import { useEffect, useState, useRef, KeyboardEvent } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { ChartCircle } from "@/components/ui/chart-circle"
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CalendarWithClockIcon } from "@/components/ui/calendar-with-clock-icon"
import { useRealtime } from "@/services/realtime-context"
import { deleteWebsite } from "@/app/actions/delete-userwebsite"
import { updateWebsiteTitle } from "@/app/actions/update-userwebsite-title"
import { WebsiteCardDelete } from "./website-card-delete"
import { WebsiteCardDropdown } from "./website-card-dropdown"
import { WebsiteCardRename } from "./website-card-rename"
import { WebsiteCardScanning } from "./website-card-scanning"

type CardState =
  | "presentationState"
  | "dropdownClicked"
  | "changeNameClicked"
  | "deleteSiteClicked"
  | "scanningState"
  | "completeScanState"

type WebsiteCardProps = {
  title: string
  baseUrl: string
  imageUrl?: string | null
  guid: string
  userId: string | null
  accessibilityScore: number | string
  scanDateTime: string
  scanId: string
  startingScanProgress?: number
  initialCardState?: CardState
  onUpdateTitle?: () => void
  onDelete?: () => void
}

export default function WebsiteCard({
  title,
  baseUrl,
  imageUrl,
  guid,
  userId,
  accessibilityScore,
  scanDateTime,
  scanId,
  startingScanProgress = 0,
  initialCardState = "presentationState",
  onUpdateTitle,
  onDelete,
}: WebsiteCardProps) {
  const router = useRouter()
  const [cardState, setCardState] = useState<CardState>(initialCardState)
  const [currentTitle, setCurrentTitle] = useState(title)
  const [titleInputField, setTitleInputField] = useState(title)
  const [scanProgress, setScanProgress] = useState<number>(startingScanProgress)
  const realtime = useRealtime()

  // -= SignalR connection =-

  const finishedScanToastShownReference = useRef(false) // this is here to ensure the toast doesn't pop twice for some reason
  useEffect(() => {
    if (!userId) {
      return
    }

    let unsubscribe: () => void = () => {}

    const run = async () => {
      await realtime.connect(userId)
      unsubscribe = realtime.onMessage(msg => {
        if (msg.type === "scan-progress" && msg.subjectId === scanId) {
          const progressPercent = Math.min(
            99,
            Math.round((msg.progress ?? 0) * 100)
          )
          setScanProgress(progressPercent)
          setCardState("scanningState")
        }

        if (msg.type === "scan-completed" && msg.subjectId === scanId) {
          setScanProgress(100)
          setCardState("completeScanState")
          if (!finishedScanToastShownReference.current) {
            finishedScanToastShownReference.current = true
            toast.success(`${currentTitle} finished scanning.`)
          }
        }
      })
    }

    run()

    return () => {
      unsubscribe()
      realtime.disconnect()
    }
  }, [userId, guid, realtime, scanId, currentTitle])

  // Title handling
  const handleTitleUpdate = async () => {
    if (titleInputField === currentTitle) {
      setCardState("presentationState")
      return
    }

    const result = await updateWebsiteTitle(guid, titleInputField)

    if (!result.success) {
      toast.error(result.message ?? "Failed to rename website")
      setTitleInputField(currentTitle)
    } else {
      setCurrentTitle(titleInputField)
      toast.success("Website renamed successfully")
      onUpdateTitle?.()
    }

    setCardState("presentationState")
  }

  const handleTitleCancel = () => {
    setTitleInputField(currentTitle)
    setCardState("presentationState")
  }

  // Keyboard listening event
  const handleKeyDown = (pressed: KeyboardEvent<HTMLInputElement>) => {
    if (pressed.key === "Enter") {
      handleTitleUpdate()
    }
    if (pressed.key === "Escape") {
      handleTitleCancel()
    }
  }

  // Deletion handling
  const handleDelete = async () => {
    const result = await deleteWebsite(guid)

    if (!result.success) {
      toast.error(result.message)
      return
    } else {
      toast.success(result.message)
      router.refresh()
      onDelete?.()
    }
  }

  // -= Scanning states =-
  // ---------------------
  if (cardState === "scanningState" || cardState === "completeScanState") {
    return (
      <WebsiteCardScanning
        cardState={cardState}
        baseUrl={baseUrl}
        guid={guid}
        scanProgress={scanProgress}
      />
    )
  }

  // -= Define TopHalf Contents =-
  // -----------------------------
  const renderTopHalf = () => {
    // DropdownClicked mode
    if (cardState === "dropdownClicked") {
      return (
        <WebsiteCardDropdown
          onChangeName={() => setCardState("changeNameClicked")}
          onDelete={() => setCardState("deleteSiteClicked")}
        />
      )
    }

    // changeNameClicked mode
    if (cardState === "changeNameClicked") {
      return (
        <WebsiteCardRename
          titleInputField={titleInputField}
          onTitleChange={t => setTitleInputField(t)}
          onSave={handleTitleUpdate}
          onCancel={handleTitleCancel}
          onKeyDown={handleKeyDown}
        />
      )
    }

    return (
      <div className="relative h-48 w-full overflow-hidden rounded-t-xl">
        <Image
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, 24rem"
          src={imageUrl ?? "/images/websitecard_placeholder.png"}
          alt={currentTitle}
        />
      </div>
    )
  }
  return (
    <>
      {/* -= Delete User Website confirmation overlay =- */}
      <Card className="group relative flex min-h-68 flex-col rounded-xl bg-card pt-0 sm:w-68">
        {cardState === "deleteSiteClicked" && (
          <WebsiteCardDelete
            currentTitle={currentTitle}
            onConfirm={handleDelete}
            onCancel={() => setCardState("presentationState")}
          />
        )}

        {/* -= Dropdown Button =- */}
        <div className="absolute top-2 right-2 z-10">
          <Button
            variant="ghost"
            size="icon"
            className="data-[state=open]:bg-btn-secondary-pressed-pressed h-10 w-10 rounded-full border-2 border-brand-accent bg-brand-primary hover:to-btn-secondary-hover"
            onClick={() =>
              setCardState(prev =>
                prev === "dropdownClicked"
                  ? "presentationState"
                  : "dropdownClicked"
              )
            }
          >
            <div className="flex flex-col gap-1">
              <div className="h-1.5 w-1.5 rounded-full bg-card-foreground" />
              <div className="h-1.5 w-1.5 rounded-full bg-card-foreground" />
              <div className="h-1.5 w-1.5 rounded-full bg-card-foreground" />
            </div>
            <span className="sr-only">Open menu</span>
          </Button>
        </div>

        {/* -= Render of the card's TopHalf =- */}
        <CardContent className="p-0">{renderTopHalf()}</CardContent>

        {/* -= Render of the card's BottomHal f=- */}
        <div className="flex items-center justify-between px-4 pt-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <span>
              <CalendarWithClockIcon />
            </span>
            <span>Last Scanned</span>
          </div>
          <span className="font-medium text-text-grey">
            {new Date(scanDateTime).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        </div>

        {/* -= Title + URL rendering =- */}
        <div className="flex flex-row items-center justify-between px-4 pt-3 pb-2">
          <div className="min-w-0">
            <CardTitle className="line-clamp-1 text-lg">
              {currentTitle}
            </CardTitle>
            <p className="truncate text-sm text-muted-foreground">{baseUrl}</p>
          </div>

          {/* -= Score display =-*/}
          <ChartCircle
            percent={Number(accessibilityScore)}
            size="small"
            displayLabel={true}
          />
        </div>

        {/* -= Render of the card's Footer =- */}
        <CardFooter className="mt-auto justify-end rounded-b-[inherit] bg-transparent">
          <Button className="w-40 rounded-2xl bg-ui-moss-green hover:bg-btn-primary-hover active:bg-btn-primary-pressed">
            <Link href={`/accessibility-dashboard/${guid}`}>
              View Dashboard
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </>
  )
}
