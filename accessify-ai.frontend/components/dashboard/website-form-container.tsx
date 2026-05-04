"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { CreateWebsiteForm } from "./create-website-form"

export function WebsiteActionsContainer() {
  const [isModalOpen, setIsModalOpen] = React.useState(false)

  return (
    <>
      <Button
        size="lg"
        onClick={() => setIsModalOpen(true)}
        className="h-12 rounded-full bg-accent-tint-100 px-6 text-sm"
      >
        Add a website<span className="ml-1">+</span>
      </Button>

      <CreateWebsiteForm
        open={isModalOpen}
        onOpenChangeAction={setIsModalOpen}
      />
    </>
  )
}
