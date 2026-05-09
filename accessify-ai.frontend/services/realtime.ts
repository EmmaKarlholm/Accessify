export type RealtimeMessage = {
  userId: string
  type: string
  subjectId?: string | null
  message: string
  progress?: number | null
  timestamp: string
}

export interface RealtimeService {
  connect(userId: string | null): Promise<void>
  disconnect(): Promise<void>
  onMessage(callback: (msg: RealtimeMessage) => void): () => void
  isConnected(): boolean
}

export class SignalRRealtimeService implements RealtimeService {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private connection: any = null
  private callbacks: Array<(msg: RealtimeMessage) => void> = []
  private _isConnected = false
  private connectionPromise: Promise<void> | null = null
  private refCount = 0

  async connect(userId: string | null): Promise<void> {
    this.refCount++
    if (this.connectionPromise) {
      return this.connectionPromise
    }

    this.connectionPromise = this.doConnect(userId)
    return this.connectionPromise
  }

  private async doConnect(userId: string | null): Promise<void> {
    const { HubConnectionBuilder, LogLevel } =
      await import("@microsoft/signalr")

    const base = process.env.NEXT_PUBLIC_PROXY_URL ?? ""
    const query = userId ? `?userId=${encodeURIComponent(userId)}` : ""
    const url = `${base.replace(/\/$/, "")}/realtime/hub${query}`

    this.connection = new HubConnectionBuilder()
      .withUrl(url)
      .withAutomaticReconnect()
      .configureLogging(LogLevel.Error)
      .build()

    this.connection.on("realtimeMessage", (msg: RealtimeMessage) =>
      this.handleMessage(msg)
    )
    this.connection.on("RealtimeMessage", (msg: RealtimeMessage) =>
      this.handleMessage(msg)
    )

    try {
      await this.connection.start()
      this._isConnected = true
    } catch (e) {
      this.connectionPromise = null
      this.refCount--
      throw e
    }
  }

  async disconnect(): Promise<void> {
    this.refCount--
    if (this.refCount <= 0) {
      this.refCount = 0
      if (this.connection) {
        await this.connection.stop()
        this.connection = null
      }
      this._isConnected = false
      this.connectionPromise = null
    }
  }

  onMessage(callback: (msg: RealtimeMessage) => void): () => void {
    this.callbacks.push(callback)
    return () => {
      this.callbacks = this.callbacks.filter(cb => cb !== callback)
    }
  }

  isConnected(): boolean {
    return this._isConnected
  }

  private handleMessage(msg: RealtimeMessage): void {
    this.callbacks.forEach(cb => cb(msg))
  }
}

export class TestRealtimeService implements RealtimeService {
  private callbacks: Array<(msg: RealtimeMessage) => void> = []
  private _isConnected = false
  private userId: string | null = null
  private connectionPromise: Promise<void> | null = null
  private refCount = 0
  private isDisconnecting = false

  async connect(userId: string | null): Promise<void> {
    this.refCount++
    if (this.connectionPromise) {
      return this.connectionPromise
    }

    this.connectionPromise = this.doConnect(userId)
    return this.connectionPromise
  }

  private async doConnect(userId: string | null): Promise<void> {
    this._isConnected = true
    this.userId = userId || "test-user"
    this.isDisconnecting = false

    // Simulate connection established
    await new Promise(resolve => setTimeout(resolve, 100))

    // Send test messages after connection
    this.sendTestMessages()
  }

  async disconnect(): Promise<void> {
    this.refCount--
    if (this.refCount <= 0) {
      this.refCount = 0
      this._isConnected = false
      this.connectionPromise = null
      this.isDisconnecting = true
    }
  }

  onMessage(callback: (msg: RealtimeMessage) => void): () => void {
    this.callbacks.push(callback)
    return () => {
      this.callbacks = this.callbacks.filter(cb => cb !== callback)
    }
  }

  isConnected(): boolean {
    return this._isConnected
  }

  private handleMessage(msg: RealtimeMessage): void {
    this.callbacks.forEach(cb => cb(msg))
  }
  //TODO: if you want to try the test service, you can add ?realtime-test=true to the URL. It will simulate a scan process with progress updates.
  private async sendTestMessages(): Promise<void> {
    const messages: RealtimeMessage[] = [
      {
        userId: this.userId!,
        type: "scan",
        message: "Starting scan...",
        progress: 0,
        timestamp: new Date().toISOString(),
      },
      {
        userId: this.userId!,
        type: "scan",
        message: "Analyzing pages...",
        progress: 0.25,
        timestamp: new Date().toISOString(),
      },
      {
        userId: this.userId!,
        type: "scan",
        message: "Checking contrast...",
        progress: 0.5,
        timestamp: new Date().toISOString(),
      },
      {
        userId: this.userId!,
        type: "scan",
        message: "Validating markup...",
        progress: 0.75,
        timestamp: new Date().toISOString(),
      },
      {
        userId: this.userId!,
        type: "scan",
        message: "Scan complete!",
        progress: 1,
        timestamp: new Date().toISOString(),
      },
    ]

    for (const msg of messages) {
      if (this.isDisconnecting) return
      await new Promise(resolve => setTimeout(resolve, 800))
      if (this.isDisconnecting) return
      this.handleMessage(msg)
    }
  }
}
