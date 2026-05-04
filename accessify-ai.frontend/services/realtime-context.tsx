"use client"

import * as React from "react"
import { RealtimeService, SignalRRealtimeService, TestRealtimeService } from "./realtime"

const RealtimeContext = React.createContext<RealtimeService | null>(null)

export function RealtimeProvider({ children, useTestService = false }: { children: React.ReactNode; useTestService?: boolean }) {
  const service = React.useMemo<RealtimeService>(
    () => (useTestService ? new TestRealtimeService() : new SignalRRealtimeService()),
    [useTestService]
  )

  return <RealtimeContext.Provider value={service}>{children}</RealtimeContext.Provider>
}

export function useRealtime(): RealtimeService {
  const service = React.useContext(RealtimeContext)
  if (!service) {
    throw new Error("useRealtime must be used within RealtimeProvider")
  }
  return service
}
