"use client"

import * as React from "react"
import { RealtimeProvider } from "@/services/realtime-context"

export function RealtimeWrapper({ children }: { children: React.ReactNode }) {
  const [useTestService, setUseTestService] = React.useState(false)

  React.useEffect(() => {
    const isTest =
      new URLSearchParams(window.location.search).get("realtime-test") ===
      "true"
    setTimeout(() => setUseTestService(isTest), 0)
  }, [])

  return (
    <RealtimeProvider useTestService={useTestService}>
      {children}
    </RealtimeProvider>
  )
}
