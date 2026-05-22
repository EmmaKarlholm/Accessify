"use client"

import { RefreshCcw } from "lucide-react"
import { useRouter } from "next/navigation"
import { useTransition } from "react"
import { Button } from "./button"
import { triggerRescan } from "@/app/actions/rescan"

export function RescanButton({ siteId }: { siteId: string }) {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  return (
    <Button
      variant="outline"
      className="w-fit rounded-full bg-brand-accent pr-3 pl-4 text-ui-white hover:bg-btn-primary-2-hover active:bg-btn-primary-2-pressed"
      disabled={isPending}
      onClick={() =>
        startTransition(async () => {
          const result = await triggerRescan(siteId)
          if (result?.success) {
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
  )
}
