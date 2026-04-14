"use client"
import { Dialog, DialogContent } from "../ui/dialog"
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
          <div className="flex flex-col items-center space-y-6">
            <div className="rounded-full bg-green-100 p-3">
              <CheckCircle2 className="h-12 w-12 text-green-600" />
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Account Deleted
              </h1>
              <p className="text-slate-500">
                Your account and all associated data have been permanently
                removed from our systems. We&apos;re sorry to see you go!
              </p>
            </div>

            <Button asChild className="w-full py-6 text-lg">
              <Link href="/login">Return to Login</Link>
            </Button>

            <Link
              href="/"
              className="text-sm text-slate-400 transition-colors hover:text-slate-600"
            >
              Go to Homepage
            </Link>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
