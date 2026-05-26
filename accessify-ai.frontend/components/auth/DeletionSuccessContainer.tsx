"use client"
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog"
import { Button } from "../ui/button"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"

export default function DeletionSuccessContainer() {
  return (
    <div>
      <Dialog open>
        <DialogContent
          className="text-center md:top-1/2 md:right-10 md:left-auto md:w-full md:max-w-xl md:translate-x-0 md:-translate-y-1/2 md:px-20 md:py-16"
          showCloseButton={false}
        >
          <DialogTitle className="sr-only">Account Deleted Successfully</DialogTitle>
          <div className="flex flex-col items-center space-y-6">
            <div className="rounded-full bg-bg-light-green p-3">
              <CheckCircle2 className="h-12 w-12 text-message-success" />
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                Account Deleted
              </h1>
              <p className="text-muted-foreground">
                Your account and all associated data have been permanently
                removed from our systems. We&apos;re sorry to see you go!
              </p>
            </div>

            <Button asChild className="w-full py-6 text-lg">
              <Link href="/login">Return to Login</Link>
            </Button>

            <Link
              href="/"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Go to Homepage
            </Link>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
