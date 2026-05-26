import {
  ScanUserResponseDto,
  AxeViolationDto,
} from "@/lib/api/generated/models"
import { cookies } from "next/headers"
import { AggregatedViolation } from "./columns"
import { IssueTabs } from "@/components/ui/issue-tabs"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Issue review",
}

export default async function IssueReviewPage({
  params,
}: {
  params: Promise<{ siteId: string }>
}) {
  const { siteId } = await params

  const cookieName = "accessify_auth"
  const cookieStore = await cookies()
  const userCookies = cookieStore.get(cookieName)?.value

  const proxyUrl = process.env.PROXY_HTTPS
  const response = await fetch(
    `${proxyUrl}/api/scans/me?UserWebsiteIds=${siteId}&Limit=1`,
    {
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        Cookie: `${cookieName}=${userCookies}`,
      },
    }
  )

  let scanData: ScanUserResponseDto[] = []

  if (response.ok) {
    scanData = await response.json()
  }

  const axeResults = scanData[0]?.axeResults || []
  const flatViolations: AxeViolationDto[] =
    axeResults?.flatMap(result => result.violations || []) || []

  const aggregatedViolations = Object.values(
    flatViolations.reduce(
      (acc, violation) => {
        const compositeKey = `${violation.id || "unknown"}|${violation.description || "unknown"}`

        if (!acc[compositeKey]) {
          acc[compositeKey] = { ...violation, pageCount: 1 }
        } else {
          acc[compositeKey].pageCount += 1
        }
        return acc
      },
      {} as Record<string, AggregatedViolation>
    )
  )

  return (
    <main id="main-content" className="w-full">
      <IssueTabs
        aggregatedViolations={aggregatedViolations}
        axeResults={axeResults}
      />
    </main>
  )
}
