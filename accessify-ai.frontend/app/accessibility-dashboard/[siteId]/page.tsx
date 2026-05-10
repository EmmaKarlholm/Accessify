import { Download, RefreshCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cookies } from "next/headers"
import { ScanUserResponseDto } from "@/lib/api/generated/models"
import { RescanButton } from "@/components/ui/rescan-button"
import { IssueSeverityCard } from "@/components/ui/issue-severity"
import { WebsiteScoreCard } from "@/components/ui/website-score"
import { LearnAboutRegulationsCard } from "@/components/ui/learn-about-regulations"
import { IssueTypesCard } from "@/components/ui/issue-types"

export default async function AccessibilityDashboardPage({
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

  const scanData: ScanUserResponseDto[] = await response.json()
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

  const amountPassedPercent = (
    (passesCount / (violationCount + passesCount)) *
    100
  ).toFixed(1)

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

  return (
    <div className="space-y-6 md:space-y-4">
      <div className="flex justify-end gap-3 md:hidden">
        {/* This button does not make sense right now since the user already has the website saved
        <Button
          variant="secondary"
          className="gap-2 rounded-full bg-[#F3F6F3] font-semibold text-slate-800 shadow-sm hover:bg-white"
        >
          Save website <Bookmark className="h-4 w-4" />
        </Button>
        */}
        <Button
          variant="secondary"
          size="icon"
          className="rounded-full bg-[#F3F6F3] text-slate-800 shadow-sm hover:bg-white"
        >
          <Download className="h-4 w-4" />
        </Button>
      </div>
      <div className="rounded-3xl bg-[#F3F6F3] p-6 shadow-sm">
        <h2 className="mb-6 text-xl font-bold text-slate-900 md:hidden">
          Overview
        </h2>
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="flex w-full flex-col text-left">
            <div className="mb-6 flex w-full flex-col items-center md:mb-0 md:block md:items-start">
              <h1 className="font-sans text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                Accessify found
                <span className="hidden md:inline">
                  {" "}
                  {violationCount} issues
                </span>
              </h1>

              <div className="mt-3 inline-flex items-center rounded-lg bg-[#EFC5C5] px-4 py-1.5 md:hidden">
                <span className="text-base font-bold text-slate-900">
                  {violationCount} issues
                </span>
              </div>
            </div>
            <p className="mt-1 text-sm font-medium text-slate-800">
              {scanData[0].baseUrl}
            </p>
            <p className="mb-4 text-xs text-slate-600 md:mb-0">
              Scan finalized{" "}
              {scanData[0].scanDateTime
                ? new Date(scanData[0].scanDateTime).toLocaleString("en-SE", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })
                : "N/A"}
            </p>
            <Button className="w-fit gap-2 rounded-full bg-[#8FBC8F] font-bold text-slate-900 hover:bg-[#7DAA7D] md:hidden">
              Rescan <RefreshCcw className="h-4 w-4" />
            </Button>
          </div>
          <div className="hidden flex-col items-end gap-2 md:flex">
            <RescanButton siteId={siteId} />
            {/*TODO: Add rescan functionality to RescanButton */}
            {/* This button does not make sense right now since the user already has the website saved
            <Button
              variant="outline"
              className="w-fit rounded-full border-slate-400 bg-transparent pr-3 pl-4 text-slate-800 hover:bg-slate-100"
            >
              Save website <Bookmark className="ml-2 h-4 w-4" />
            </Button>
            */}
            {/* This button does not make sense right now since the user already has the website saved
            <Button
              variant="outline"
              className="w-fit rounded-full border-slate-400 bg-transparent pr-3 pl-4 text-slate-800 hover:bg-slate-100"
            >
              Download Scan <Download className="ml-2 h-4 w-4" />
            </Button>
            */}
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 md:gap-4">
        <WebsiteScoreCard
          amountPassedPercent={Number(amountPassedPercent)}
          siteId={siteId}
        />

        <LearnAboutRegulationsCard />

        <IssueSeverityCard
          critical={severityCounts.critical}
          high={severityCounts.high}
          medium={severityCounts.medium}
          low={severityCounts.low}
        />

        <IssueTypesCard />
      </div>
    </div>
  )
}
