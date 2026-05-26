import { cookies } from "next/headers"
import {
  ScanIdResponseDto,
  ScanUserResponseDto,
} from "@/lib/api/generated/models"
import { IssueSeverityCard } from "@/components/ui/issue-severity"
import { WebsiteScoreCard } from "@/components/ui/website-score"
import { LearnAboutRegulationsCard } from "@/components/ui/learn-about-regulations"
import { IssueTypesCard } from "@/components/ui/issue-types"
import { GeneralDataCard } from "@/components/ui/dashboard-general-data-card"
import LoadingContainer from "@/components/loading/loading-container"
import { Metadata } from "next"
import { fetchWebsites } from "@/app/actions/get-websites"
import { RescanButton } from "@/components/ui/rescan-button"

export const metadata: Metadata = {
  title: "Scan overview",
}

async function fetchScanData(siteId: string, userCookies: string | undefined) {
  const proxyUrl = process.env.PROXY_HTTPS

  try {
    const response = await fetch(
      `${proxyUrl}/api/scans/me?UserWebsiteIds=${siteId}&Limit=1`,
      {
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
          Cookie: `accessify_auth=${userCookies}`,
        },
      }
    )

    if (!response.ok) {
      throw new Error("Failed to fetch scan data")
    }

    const scanData: ScanUserResponseDto[] = await response.json()
    return scanData
  } catch (error) {
    console.error("Error fetching scan data:", error)
    return null
  }
}

async function fetchScanProgress(
  siteId: string,
  userCookies: string | undefined
) {
  const proxyUrl = process.env.PROXY_HTTPS

  try {
    const response = await fetch(`${proxyUrl}/api/scans/me/${siteId}`, {
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        Cookie: `accessify_auth=${userCookies}`,
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch scan data: ${response.statusText}`)
    }

    const scanProgress: ScanIdResponseDto = await response.json()
    return scanProgress
  } catch (error) {
    console.error("Error fetching scan data:", error)
    return null
  }
}

export default async function AccessibilityDashboardPage({
  params,
}: {
  params: Promise<{ siteId: string }>
}) {
  const { siteId } = await params

  const cookieName = "accessify_auth"
  const cookieStore = await cookies()
  const userCookies = cookieStore.get(cookieName)?.value
  let userId = ""

  try {
    const rawUserData = cookieStore.get("userData")?.value
    if (rawUserData) {
      const parsedUserData = JSON.parse(decodeURIComponent(rawUserData))
      userId = parsedUserData?.id || ""
    }
  } catch {
    userId = ""
  }

  // Fetch scan progress to check if the scan is still in progress
  const scanProgress = await fetchScanProgress(siteId, userCookies)

  if (scanProgress) {
    const isScanInProgress = !scanProgress.isCompleted
    if (isScanInProgress) {
      return <LoadingContainer userId={userId} scanId={scanProgress.scanId} />
    }
  }

  const scanData = await fetchScanData(siteId, userCookies)
  const rescanErrorMessage: string | null = null

  if (!scanData || scanData.length === 0) {
    return (
      <div className="space-y-6 md:space-y-4">
        <GeneralDataCard
          violationCount={0}
          baseUrl="Unknown website"
          siteId={siteId}
          scanDateTime=""
          rescanErrorMessage={rescanErrorMessage}
        />
        <div className="flex h-64 items-center justify-center">
          <p className="text-gray-500">No scan data available for this site.</p>
        </div>
      </div>
    )
  }

  const axeResults = scanData[0].axeResults

  const violationCount =
    axeResults?.reduce(
      (total, axeResult) =>
        total +
        (axeResult.violations?.reduce(
          (sum, violation) => sum + (violation.nodes?.length ?? 0),
          0
        ) ?? 0),
      0
    ) ?? 0

  const passesCount =
    axeResults?.reduce(
      (total, axeResult) => total + (Number(axeResult.passes) ?? 0),
      0
    ) ?? 0

  const totalCount = violationCount + passesCount
  const amountPassedPercent = totalCount
    ? ((passesCount / totalCount) * 100).toFixed(1)
    : "0.0"

  let baseUrl = scanData?.[0]?.baseUrl ?? ""
  if (!baseUrl) {
    try {
      const websites = await fetchWebsites()
      baseUrl =
        websites.find(website => website.siteId === siteId)?.baseUrl ??
        "Unknown website"
    } catch {
      baseUrl = "Unknown website"
    }
  }

  const scanDateTime = scanData?.[0]?.scanDateTime ?? ""

  const severityCounts = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
  }

  axeResults?.forEach(axeResult => {
    axeResult.violations?.forEach(violation => {
      const nodes = violation.nodes?.length ?? 0
      switch (violation.impact) {
        case "critical":
          severityCounts.critical += nodes
          break
        case "serious":
          severityCounts.high += nodes
          break
        case "moderate":
          severityCounts.medium += nodes
          break
        case "minor":
          severityCounts.low += nodes
          break
      }
    })
  })

  const ruleIdCounts: Record<string, number> = {}

  axeResults?.forEach(axeResult => {
    axeResult.violations?.forEach(violation => {
      if (!violation.id) return
      ruleIdCounts[violation.id] =
        (ruleIdCounts[violation.id] ?? 0) + (violation.nodes?.length ?? 0)
    })
  })

  const topThreeIssueTypes = Object.entries(ruleIdCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([id, count]) => ({ id, count }))

  return (
    <main id="main-content" className="space-y-6 md:space-y-4">
      <div className="flex justify-start md:hidden">
        <RescanButton siteId={siteId} />
      </div>
      <GeneralDataCard
        violationCount={violationCount}
        baseUrl={baseUrl}
        siteId={siteId}
        scanDateTime={scanDateTime}
        rescanErrorMessage={rescanErrorMessage}
      />

      <div className="grid grid-cols-1 gap-4 rounded-2xl bg-ui-soft-reed md:grid-cols-[1.75fr_1fr] md:rounded-none md:bg-transparent">
        <WebsiteScoreCard
          amountPassedPercent={Number(amountPassedPercent)}
          siteId={siteId}
        />

        <LearnAboutRegulationsCard />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-0 md:rounded-b-2xl md:bg-ui-soft-reed">
        <IssueSeverityCard
          critical={severityCounts.critical}
          high={severityCounts.high}
          medium={severityCounts.medium}
          low={severityCounts.low}
        />

        <IssueTypesCard issueTypes={topThreeIssueTypes} />
      </div>
    </main>
  )
}
