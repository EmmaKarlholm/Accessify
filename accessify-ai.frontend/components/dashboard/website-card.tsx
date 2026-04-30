"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import { Edit, Play, Trash } from "lucide-react"
import { useState, KeyboardEvent } from "react"
import { toast } from "sonner"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardAction,
} from "@/components/ui/card"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { deleteWebsite } from "@/app/actions/delete-userwebsite"
import { updateWebsiteTitle } from "@/app/actions/update-userwebsite-title"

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
  //dashboardHref,
  guid,
  onUpdateTitle,
  onDelete,
}: WebsiteCardProps) {
  const router = useRouter()
  const [isEditing, setIsEditing] = useState(false)
  const [currentTitle, setCurrentTitle] = useState(title)
  const [isDeleting, setIsDeleting] = useState(false)

  // Rerun handling
  const handleRerunScan = async () => {
    alert("Not implemented yet (and maybe it won't even be here?)")
  }

  // Title handling
  const handleTitleUpdate = async () => {
    setIsEditing(false)

    if (currentTitle === title) {
      return
    }

    const result = await updateWebsiteTitle(guid, currentTitle)

    if (!result.success) {
      toast.error(
        result.message ?? "Error message which should be expanded upon"
      )
      setCurrentTitle(title)
      return
    }

    toast.success("Website renamed successfully")
    onUpdateTitle?.()
  }

  // Keyboard listening event
  const handleKeyDown = (pressed: KeyboardEvent) => {
    if (pressed.key === "Enter") handleTitleUpdate()
    if (pressed.key === "Escape") {
      setCurrentTitle(title)
      setIsEditing(false)
    }
  }

  // Deletion handling
  const handleDelete = async () => {
    const confirmationChoice = window.confirm(`Remove ${currentTitle}?`)
    if (confirmationChoice === false) {
      return
    }

    setIsDeleting(true)
    const result = await deleteWebsite(guid)

    if (!result.success) {
      toast.error(result.message)
      setIsDeleting(false)
      return
    }

    toast.success(result.message)
    router.refresh()
    onDelete?.()
  }

  return (
    <Card className="group relative flex min-h-88 w-full max-w-68 flex-col rounded-xl">
      <CardHeader className="space-y-1 pb-2">
        {isEditing ? (
          <Input
            autoFocus
            value={currentTitle}
            onChange={pressed => setCurrentTitle(pressed.target.value)}
            onBlur={handleTitleUpdate}
            onKeyDown={handleKeyDown}
            className="h-7 text-lg font-semibold"
          />
        ) : (
          <CardTitle className="line-clamp-1 text-lg">{currentTitle}</CardTitle>
        )}
        <p className="truncate text-sm text-muted-foreground">{baseUrl}</p>

        <CardAction>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 rounded-full bg-[rgb(139,174,107)] text-black shadow-sm hover:bg-[rgb(202,250,180)] data-[state=open]:bg-[rgb(202,250,180)]"
              >
                <div className="flex flex-col gap-1">
                  <div className="h-1.5 w-1.5 rounded-full bg-gray-800" />
                  <div className="h-1.5 w-1.5 rounded-full bg-gray-800" />
                  <div className="h-1.5 w-1.5 rounded-full bg-gray-800" />
                </div>
                <span className="sr-only">Open menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuItem onClick={handleRerunScan}>
                <Play className="mr-2 h-4 w-4" /> Rerun Scan
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setIsEditing(true)}>
                <Edit className="mr-2 h-4 w-4" /> Rename
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={handleDelete}
                className="text-destructive focus:text-destructive"
              >
                <Trash className="mr-2 h-4 w-4" /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>

      <CardContent>
        <div className="relative aspect-video w-full overflow-hidden">
          <Image
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 24rem"
            src={imageUrl ?? "/images/websitecard_placeholder.png"}
            alt="placeholder"
          />
        </div>
      </CardContent>

      <CardFooter className="mt-auto justify-end rounded-b-[inherit] bg-transparent">
        {/* TODO: Make this navigate to website dashboard*/}
        <Button className="w-40 rounded-2xl">View Dashboard</Button>
      </CardFooter>
    </Card>
  )
}
