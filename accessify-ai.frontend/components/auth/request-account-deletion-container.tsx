"use client"

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { RequestAccountDeletionForm } from "./request-account-deletion-form"

type RequestDeletionContainerProps = {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

export default function RequestDeletionContainer({
  isOpen,
  setIsOpen,
}: RequestDeletionContainerProps) {
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent
        className="md:top-1/2 md:right-10 md:left-auto md:w-full md:max-w-xl md:translate-x-0 md:-translate-y-1/2 md:px-20 md:py-16"
        showCloseButton={false}
      >
        <DialogTitle className="sr-only">Request Account Deletion</DialogTitle>
        <RequestAccountDeletionForm closeModalAction={() => setIsOpen(false)} />
      </DialogContent>
    </Dialog>
  )
}
