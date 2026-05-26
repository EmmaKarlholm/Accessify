"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { CreateWebsiteForm } from "./create-website-form"
import { Plus } from "lucide-react"

export function WebsiteActionsContainer() {
  const [isModalOpen, setIsModalOpen] = React.useState(false)

  return (
    <>
      <Button
        size="lg"
        onClick={() => setIsModalOpen(true)}
        className="h-10 rounded-full bg-ui-moss-green px-4 text-[17px] font-normal text-text-dark hover:bg-btn-primary-hover active:bg-btn-primary-pressed md:px-6 dark:bg-[#bcd4a6]"
      >
        Add Website <Plus className="h-5 w-5" />
      </Button>

      <CreateWebsiteForm
        open={isModalOpen}
        onOpenChangeAction={setIsModalOpen}
      />
    </>
  )
}
