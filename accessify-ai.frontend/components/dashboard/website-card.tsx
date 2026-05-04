"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import { useState, KeyboardEvent } from "react"
import { toast } from "sonner"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { CalendarWithClockIcon } from "@/components/ui/calendar-with-clock-icon"
import { deleteWebsite } from "@/app/actions/delete-userwebsite"
import { updateWebsiteTitle } from "@/app/actions/update-userwebsite-title"

type CardState =
  | "defaultState"
  | "dropdownClicked"
  | "changeNameClicked"
  | "deleteSiteClicked"

type WebsiteCardProps = {
  title: string
  baseUrl: string
  imageUrl?: string | null
  //dashboardHref: string
  guid: string
  onUpdateTitle?: () => void
  onDelete?: () => void
}

export default function WebsiteCard({
  title,
  baseUrl,
  imageUrl,
  guid,
  onUpdateTitle,
  onDelete,
}: WebsiteCardProps) {
  const router = useRouter()
  const [cardState, setCardState] = useState<CardState>("defaultState")
  const [currentTitle, setCurrentTitle] = useState(title)

  // Title handling
  const handleTitleUpdate = async () => {
    if (currentTitle === title) {
      setCardState("defaultState")
      return
    }

    const result = await updateWebsiteTitle(guid, currentTitle)

    if (!result.success) {
      toast.error(result.message ?? "Failed to rename website")
      setCurrentTitle(title)
    } else {
      toast.success("Website renamed successfully")
      onUpdateTitle?.()
    }

    setCardState("defaultState")
  }

  const handleTitleCancel = () => {
    setCurrentTitle(title)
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

  // -= Define TopHalf Contents =-
  const renderTopHalf = () => {
    // DropdownClicked mode
    if (cardState === "dropdownClicked") {
      return (
        <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 pt-12">
          <Button
            variant="outline"
            className="w-48 gap-2 rounded-full"
            onClick={() => setCardState("changeNameClicked")}
          >
            ✏️ Change name
          </Button>
          <Button
            variant="outline"
            className="w-48 gap-2 rounded-full"
            onClick={() => {
              setCardState("deleteSiteClicked")
            }}
          >
            🗑️ Remove Website
          </Button>
        </div>
      )
    }

    // changeNameClicked mode
    if (cardState === "changeNameClicked") {
      return (
        <div className="flex aspect-video w-full flex-col items-center justify-center gap-4 px-6 pt-12">
          <p className="text-base font-semibold">Edit Name</p>
          <Input
            autoFocus
            value={currentTitle}
            onChange={e => setCurrentTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Website name"
            className="rounded-full text-center"
          />
          <div className="flex gap-2">
            <Button className="rounded-full px-6" onClick={handleTitleUpdate}>
              Save
            </Button>
            <Button
              variant="outline"
              className="rounded-full px-6"
              onClick={handleTitleCancel}
            >
              Cancel
            </Button>
          </div>
        </div>
      )
    }

    // Image rendering
    // TODO: Unplaceholder this image.
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-t-xl">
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

  // deleteSiteClicked mode
  if (cardState === "deleteSiteClicked") {
    return (
      <Card className="flex min-h-88 w-full max-w-68 flex-col items-center justify-center rounded-xl px-6 text-center">
        <div className="absolute top-2 right-2 z-10">
          <Button
            variant="ghost"
            size="icon"
            className="h-10 w-10 rounded-full bg-[rgb(139,174,107)] text-black shadow-sm hover:bg-[rgb(202,250,180)]"
            onClick={() => setCardState("defaultState")}
          >
            <div className="flex flex-col gap-1">
              <div className="h-1.5 w-1.5 rounded-full bg-gray-800" />
              <div className="h-1.5 w-1.5 rounded-full bg-gray-800" />
              <div className="h-1.5 w-1.5 rounded-full bg-gray-800" />
            </div>
            <span className="sr-only">Close dropdownClicked</span>
          </Button>
        </div>
        <p className="text-lg font-bold">Remove {currentTitle}?</p>
        <p className="mt-3 text-sm text-muted-foreground">
          This action will delete all data <strong>Accessify</strong> has stored
          about your website, as well as any code generated. Are you sure?
        </p>
        <div className="mt-6 flex gap-2">
          <Button
            variant="destructive"
            className="rounded-full px-6"
            onClick={handleDelete}
          >
            Delete
          </Button>
          <Button
            variant="outline"
            className="rounded-full px-6"
            onClick={() => setCardState("defaultState")}
          >
            Cancel
          </Button>
        </div>
      </Card>
    )
  }

  return (
    <>
      <Card className="group relative flex min-h-88 w-full max-w-68 flex-col rounded-xl pt-0">
        {/* -= Dropdown Button =- */}
        <div className="absolute top-2 right-2 z-10">
          <Button
            variant="ghost"
            size="icon"
            className="h-10 w-10 rounded-full bg-[rgb(139,174,107)] text-black shadow-sm hover:bg-[rgb(202,250,180)] data-[state=open]:bg-[rgb(202,250,180)]"
            onClick={() =>
              setCardState(prev =>
                prev === "dropdownClicked" ? "defaultState" : "dropdownClicked"
              )
            }
          >
            <div className="flex flex-col gap-1">
              <div className="h-1.5 w-1.5 rounded-full bg-gray-800" />
              <div className="h-1.5 w-1.5 rounded-full bg-gray-800" />
              <div className="h-1.5 w-1.5 rounded-full bg-gray-800" />
            </div>
            <span className="sr-only">Open dropdownClicked</span>
          </Button>
        </div>

        {/* -= Render of the card's TopHalf =- */}
        <CardContent className="p-0">{renderTopHalf()}</CardContent>

        {/* -= Render of the card's BottomHal f=- */}
        {/* TODO: Last Scanned should grab DateTime to be displayed. */}
        {/* TODO: Grab data of the Score and render a graph*/}
        <div className="flex items-center justify-between px-4 pt-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <span>
              <CalendarWithClockIcon />
            </span>
            <span>Last Scanned</span>
          </div>
          <span className="font-medium text-[rgb(139,174,107)]">
            {new Date().toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        </div>
        <CardHeader className="space-y-1 pt-3 pb-2">
          <CardTitle className="line-clamp-1 text-lg">{currentTitle}</CardTitle>
          <p className="truncate text-sm text-muted-foreground">{baseUrl}</p>
        </CardHeader>

        {/* -= Render of the card's Footer =- */}
        <CardFooter className="mt-auto justify-end rounded-b-[inherit] bg-transparent">
          <Button className="w-40 rounded-2xl">View Dashboard</Button>
        </CardFooter>
      </Card>
    </>
  )
}
