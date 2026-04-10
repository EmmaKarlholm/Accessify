"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { CreateWebsiteForm } from "./create-website-form"

export function WebsiteActionsContainer() {
  const [isModalOpen, setIsModalOpen] = React.useState(false)

  return (
    <>
      <Button size="lg" onClick={() => setIsModalOpen(true)}>
        + Add New Website
      </Button>

      <CreateWebsiteForm
        open={isModalOpen}
        onOpenChangeAction={setIsModalOpen}
      />
    </>
  )
}
