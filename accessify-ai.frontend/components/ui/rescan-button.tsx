"use client"

import { RefreshCcw } from "lucide-react"
import { Button } from "./button"
import { useTransition } from "react"
import { triggerRescan } from "@/app/actions/rescan"

export function RescanButton({ siteId }: { siteId: string }) {
  const [isPending, startTransition] = useTransition()

  return (
    <Button
      variant="outline"
      className="w-fit rounded-full border-slate-400 bg-transparent pr-3 pl-4 text-slate-800 hover:bg-slate-100"
      disabled={isPending}
      onClick={() =>
        startTransition(async () => {
          await triggerRescan(siteId)
        })
      }
    >
      Rescan
      <RefreshCcw
        className={`ml-2 h-4 w-4 ${isPending ? "animate-spin" : ""}`}
      />
    </Button>
  )
}