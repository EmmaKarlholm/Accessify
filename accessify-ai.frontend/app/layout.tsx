import { Geist_Mono, Lexend, Inter, Playfair_Display } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { Toaster } from "sonner"
import { RealtimeProgress } from "@/components/dashboard/realtime-progress"
import { RealtimeWrapper } from "@/components/realtime-wrapper"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: {
    template: "%s | Accessify",
    default: "Accessify",
  },
}

const playfairDisplayHeading = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
})

const lexend = Lexend({ subsets: ["latin"], variable: "--font-lexend" })
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        lexend.variable,
        inter.variable,
        playfairDisplayHeading.variable
      )}
    >
      <body>
        <ThemeProvider>
          <RealtimeWrapper>
            <div>{children}</div>
            <Toaster expand />
            <RealtimeProgress />
          </RealtimeWrapper>
        </ThemeProvider>
      </body>
    </html>
  )
}
