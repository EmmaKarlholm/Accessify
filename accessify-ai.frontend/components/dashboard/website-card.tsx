"use client"

import Image from "next/image"
import { Edit, Play, Trash } from "lucide-react"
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { updateWebsiteTitle } from "@/app/actions/update-userwebsite-title"

type WebsiteCardProps = {
  title: string
  baseUrl: string
  imageUrl?: string | null
  //dashboardHref: string
  guid: string
  onRescan?: () => void
  onUpdateTitle?: () => void
  onDelete?: () => void
}

export default function WebsiteCard({
  title,
  baseUrl,
  imageUrl,
  //dashboardHref,
  guid,
  onRescan,
  onUpdateTitle,
  onDelete,
}: WebsiteCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [currentTitle, setCurrentTitle] = useState(title)

  const handleTitleUpdate = async () => {
    setIsEditing(false)

    if (currentTitle === title) {
      return
    }

    const result = await updateWebsiteTitle(guid, currentTitle)

    if (!result.success) {
      toast.error(result.message ?? "Error message which should be expanded upon")
      setCurrentTitle(title)
      return
    }

    toast.success("Website renamed successfully")
    onUpdateTitle?.()
  }

  const handleKeyDown = (pressed: KeyboardEvent) => {
    if (pressed.key === "Enter") handleTitleUpdate()
    if (pressed.key === "Escape") {
      setCurrentTitle(title)
      setIsEditing(false)
    }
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
      </CardHeader>

      <div className="absolute top-2 right-2 z-10">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 rounded-full bg-[rgb(139,174,107)] text-black shadow-sm hover:bg-[rgb(202,250,180)]"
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
            <DropdownMenuItem onClick={onRescan}>
              <Play className="mr-2 h-4 w-4" /> Rerun Scan
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setIsEditing(true)}>
              <Edit className="mr-2 h-4 w-4" /> Rename
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={onDelete}
              className="text-destructive focus:text-destructive"
            >
              <Trash className="mr-2 h-4 w-4" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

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
