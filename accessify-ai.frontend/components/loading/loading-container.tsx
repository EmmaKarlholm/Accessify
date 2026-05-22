"use client"
import { useRealtime } from "@/services/realtime-context"
import React from "react"
import LoadingAnimation from "./loading-bar"
import { useRouter } from "next/navigation"

// Get data from SignalR and pass it to the loading animation component

export default function LoadingContainer({
  userId,
  scanId,
}: {
  userId: string
  scanId: string
}) {
  const realtime = useRealtime()
  const [progress, setProgress] = React.useState(0)
  const totalSteps = 5
  const currentStep = Math.min(
    totalSteps,
    Math.max(0, Math.floor(progress * totalSteps))
  )
  const router = useRouter()

  React.useEffect(() => {
    let unsubscribe: (() => void) | null = null
    let isMounted = true

    const run = async () => {
      await realtime.connect(userId)
      if (!isMounted) return

      unsubscribe = realtime.onMessage(msg => {
        if (
          msg.progress !== null &&
          msg.progress !== undefined &&
          msg.type === "scan-progress" &&
          msg.subjectId === scanId
        ) {
          setProgress(msg.progress)
        } else if (msg.type === "scan-completed" && msg.subjectId === scanId) {
          setProgress(1)
          if (unsubscribe) unsubscribe()
          realtime.disconnect()
          // Wait for database to update before refreshing
          setTimeout(() => {
            router.refresh()
          }, 1500)
        }
      })
    }

    run()

    return () => {
      isMounted = false
      if (unsubscribe) unsubscribe()
      realtime.disconnect()
    }
  }, [realtime, userId, scanId, router])
  return userId ? <LoadingAnimation currentstep={currentStep} /> : null
}
