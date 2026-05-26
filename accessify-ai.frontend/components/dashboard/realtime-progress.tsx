"use client"

import * as React from "react"
import { useRealtime } from "@/services/realtime-context"
import type { RealtimeMessage } from "@/services/realtime"

export function RealtimeProgress() {
  const realtimeService = useRealtime()
  const [connected, setConnected] = React.useState(false)
  const [progress, setProgress] = React.useState<number | null>(null)
  const [text, setText] = React.useState<string | null>(null)
  const [currentUserId, setCurrentUserId] = React.useState<string | null>(null)

  const [isLoaded, setIsLoaded] = React.useState(false)

  // Read user ID from cookie
  React.useEffect(() => {
    try {
      const cookie = document.cookie
        .split("; ")
        .find(c => c.startsWith("userData="))
      if (cookie) {
        const raw = decodeURIComponent(cookie.split("=")[1])
        const parsed = JSON.parse(raw)
        if (parsed && parsed.id) {
          setTimeout(() => {
            setCurrentUserId(parsed.id)
            setIsLoaded(true)
          }, 0)
          return
        }
      }
    } catch {
      // ignore
    }
    setIsLoaded(true)
  }, [])

  // Connect to service and listen for messages
  React.useEffect(() => {
    if (!realtimeService || !isLoaded) return

    const connect = async () => {
      try {
        await realtimeService.connect(currentUserId)
        setConnected(true)
      } catch {
        setConnected(false)
      }
    }

    connect()

    const unsubscribe = realtimeService.onMessage((msg: RealtimeMessage) => {
      // Filter by user ID if we have one
      if (currentUserId && msg.userId !== currentUserId) return

      if (msg.progress !== null && msg.progress !== undefined) {
        setProgress(Math.max(0, Math.min(1, msg.progress)))
        setText(msg.message)
      } else {
        setText(msg.message)
      }
    })

    return () => {
      unsubscribe()
      void realtimeService.disconnect()
    }
  }, [realtimeService, currentUserId, isLoaded])

  React.useEffect(() => {
    if (progress === null) return
    if (progress >= 1) {
      const t = setTimeout(() => {
        setProgress(null)
        setText(null)
      }, 4000)
      return () => clearTimeout(t)
    }
  }, [progress])

  if (progress === null && !text) return null

  const percent = progress !== null ? Math.round(progress * 100) : undefined

  return (
    <div className="fixed bottom-6 left-4 z-50 w-80 rounded-lg bg-white/90 p-3 shadow-lg backdrop-blur-sm dark:bg-black/70">
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium">Real-time scan</div>
        <div className="text-xs text-muted-foreground">
          {connected ? "connected" : "connecting..."}
        </div>
      </div>

      {percent !== undefined ? (
        <div className="mt-2 h-3 w-full rounded-full bg-slate-200 dark:bg-slate-700">
          <div
            className="h-3 rounded-full bg-sky-600 transition-all"
            style={{ width: `${percent}%` }}
          />
        </div>
      ) : (
        <div className="mt-2 text-xs text-muted-foreground">{text}</div>
      )}

      {percent !== undefined && (
        <div className="mt-2 text-right text-xs text-muted-foreground">
          {percent}%
        </div>
      )}
    </div>
  )
}
