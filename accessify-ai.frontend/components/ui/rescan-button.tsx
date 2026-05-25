"use client"

import { RefreshCcw, X } from "lucide-react"
import { Button } from "./button"
import { useState, useTransition } from "react"
import { triggerRescan } from "@/app/actions/rescan"
import { useRouter } from "next/navigation"

export function RescanButton({
  siteId,
  initialErrorMessage,
}: {
  siteId: string
  initialErrorMessage?: string | null
}) {
  const [isPending, startTransition] = useTransition()
  const [errorMessage, setErrorMessage] = useState<string | null>(
    initialErrorMessage ?? null
  )
  const router = useRouter()

  return (
    <div className="flex flex-col items-end gap-3">
      {errorMessage ? (
        <div className="flex w-full items-center justify-between rounded-lg border border-ui-error bg-ui-error/10 px-4 py-2 text-sm font-semibold text-ui-error">
          <span>{errorMessage}</span>
          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold uppercase tracking-wide hover:bg-ui-error/10"
            onClick={() => setErrorMessage(null)}
            aria-label="Dismiss scan error"
          >
            Dismiss
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : null}
      <Button
        variant="outline"
        className="w-fit rounded-full bg-brand-accent pr-3 pl-4 text-ui-white hover:bg-btn-primary-2-hover active:bg-btn-primary-2-pressed"
        disabled={isPending}
        onClick={() =>
          startTransition(async () => {
            const result = await triggerRescan(siteId)

            if (
              !result?.success &&
              result?.message === "Target website could not be reached."
            ) {
              setErrorMessage(
                result.message ?? "Target website could not be reached."
              )
              return
            }

            if (result?.success) {
              setErrorMessage(null)
              router.refresh()
            }
          })
        }
      >
        Rescan
        <RefreshCcw
          className={`ml-2 h-4 w-4 ${isPending ? "animate-spin" : ""}`}
        />
      </Button>
    </div>
  )
}
