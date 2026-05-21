"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import { useEffect, useState, KeyboardEvent } from "react"
import { toast } from "sonner"
import { ChartCircle } from "@/components/ui/chart-circle"
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import Link from "next/link"
import { CalendarWithClockIcon } from "@/components/ui/calendar-with-clock-icon"
import { deleteWebsite } from "@/app/actions/delete-userwebsite"
import { updateWebsiteTitle } from "@/app/actions/update-userwebsite-title"
import { useRealtime } from "@/services/realtime-context"
import { Pen, Trash2 } from "lucide-react"

type CardState =
  | "defaultState"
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
  initialCardState = "defaultState",
  onUpdateTitle,
  onDelete,
}: WebsiteCardProps) {
  const router = useRouter()
  const [cardState, setCardState] = useState<CardState>(initialCardState)
  const [currentTitle, setCurrentTitle] = useState(title)
  const [titleInputField, setTitleInputField] = useState(title)
  const [scanProgress, setScanProgress] = useState<number>(startingScanProgress)
  const realtime = useRealtime()
  const scanCompleteToRedrawDelay = 3000

  // -= SignalR connection =-
  useEffect(() => {
    if (!userId) {
      return
    }

    let unsubscribe: () => void = () => {}

    const run = async () => {
      await realtime.connect(userId)
      unsubscribe = realtime.onMessage(msg => {
        console.log("SignalR message:", msg)
        console.log("Card guid:", guid)
        if (msg.type === "scan-progress" && msg.subjectId === scanId) {
          const progressPercent = Math.round((msg.progress ?? 0) * 100)
          setScanProgress(progressPercent)
          setCardState("scanningState")

          if (progressPercent >= 100) {
            setCardState("completeScanState")
          }
        }
      })
    }

    run()

    return () => {
      unsubscribe()
      realtime.disconnect()
    }
  }, [userId, guid, realtime, scanId])

  // The reaction when a scan finishes
  useEffect(() => {
    if (cardState === "completeScanState") {
      toast.success(`${currentTitle} finished scanning.`)
      const countdown = setTimeout(() => {
        setCardState("defaultState")
      }, scanCompleteToRedrawDelay)
      return () => clearTimeout(countdown)
    }
  }, [cardState, currentTitle, scanCompleteToRedrawDelay])

  // Title handling
  const handleTitleUpdate = async () => {
    if (titleInputField === currentTitle) {
      setCardState("defaultState")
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

    setCardState("defaultState")
  }

  const handleTitleCancel = () => {
    setTitleInputField(currentTitle)
    setCardState("defaultState")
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
              className={
                justFinished ? "text-lg font-bold" : "text-sm font-bold"
              }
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

  // -= Define TopHalf Contents =-
  // -----------------------------
  const renderTopHalf = () => {
    // DropdownClicked mode
    if (cardState === "dropdownClicked") {
      return (
        <div className="flex h-48 w-full flex-col items-center justify-center gap-3 pt-12">
          <Button
            variant="outline"
            className="w-48 gap-2 rounded-full bg-brand-accent text-white hover:bg-btn-primary-2-hover active:bg-btn-primary-2-pressed"
            onClick={() => setCardState("changeNameClicked")}
          >
            Change name <Pen />
          </Button>
          <Button
            variant="outline"
            className="w-48 gap-2 rounded-full bg-brand-accent text-white hover:bg-btn-primary-2-hover active:bg-btn-primary-2-pressed"
            onClick={() => {
              setCardState("deleteSiteClicked")
            }}
          >
            Remove Website <Trash2 />
          </Button>
        </div>
      )
    }

    // changeNameClicked mode
    if (cardState === "changeNameClicked") {
      return (
        <div className="flex h-48 w-full flex-col items-center justify-center gap-4 px-6 pt-12">
          <p className="text-base font-semibold">Edit Name</p>
          <Input
            autoFocus
            value={titleInputField}
            onChange={t => setTitleInputField(t.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Website name"
            className="rounded-full text-center"
          />
          <div className="flex gap-2">
            <Button
              className="rounded-full bg-ui-moss-green px-6 hover:bg-btn-primary-hover active:bg-btn-primary-pressed"
              onClick={handleTitleUpdate}
            >
              Save
            </Button>
            <Button
              variant="outline"
              className="rounded-full bg-brand-primary px-6 hover:bg-btn-secondary-hover active:bg-btn-secondary-pressed"
              onClick={handleTitleCancel}
            >
              Cancel
            </Button>
          </div>
        </div>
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
      <Card className="group relative flex min-h-68 w-68 flex-col rounded-xl bg-card pt-0">
        {/* -= Delete User Website confirmation overlay =- */}
        {cardState === "deleteSiteClicked" && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center rounded-xl bg-card px-6 text-center">
            <p className="text-lg font-bold">Remove {currentTitle}?</p>
            <p className="mt-3 text-sm text-muted-foreground">
              This action will delete all data <strong>Accessify</strong> has
              stored about your website, as well as any code generated. Are you
              sure?
            </p>
            <div className="mt-6 flex gap-2">
              <Button
                variant="destructive"
                className="rounded-full bg-ui-error px-6 text-white hover:bg-btn-cancel-hover active:bg-btn-cancel-pressed"
                onClick={handleDelete}
              >
                Delete
              </Button>
              <Button
                variant="outline"
                className="rounded-full bg-brand-primary px-6 hover:bg-btn-secondary-hover active:bg-btn-secondary-pressed"
                onClick={() => setCardState("defaultState")}
              >
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* -= Dropdown Button =- */}
        <div className="absolute top-2 right-2 z-10">
          <Button
            variant="ghost"
            size="icon"
            className="data-[state=open]:bg-btn-secondary-pressed-pressed h-10 w-10 rounded-full border-2 border-brand-accent bg-brand-primary hover:to-btn-secondary-hover"
            onClick={() =>
              setCardState(prev =>
                prev === "dropdownClicked" ? "defaultState" : "dropdownClicked"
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
          {/* TODO: Link the arbitrary number to real data */}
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
