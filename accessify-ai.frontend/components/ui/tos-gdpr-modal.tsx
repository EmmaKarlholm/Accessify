"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog"

export function TosAndGdprModal({ open, onOpenChange }: {
    open: boolean,
    onOpenChange: (open: boolean) => void
}) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogTitle></DialogTitle>
            <DialogHeader></DialogHeader>
                <DialogContent>
                    TOS
                </DialogContent>
        </Dialog>
    )
}