"use client"
import { useRealtime } from "@/services/realtime-context"
import React from "react"
import LoadingAnimation from "./loading-bar"
// Get data from SignalR and pass it to the loading animation component

// scan-progress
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

  React.useEffect(() => {
    let unsubscribe: () => void = () => {}
    const run = async () => {
      await realtime.connect(userId)
      unsubscribe = realtime.onMessage(msg => {
        if (
          msg.progress &&
          msg.type === "scan-progress" &&
          msg.subjectId === scanId
        ) {
          setProgress(msg.progress)
        }
      })
    }

    run()

    return () => {
      unsubscribe()
      realtime.disconnect()
    }
  }, [realtime, userId, scanId])
  return userId ? <LoadingAnimation currentstep={currentStep} /> : null
}
