import Link from "next/link"
import {
  Download,
  AlertTriangle,
  Scale,
  RefreshCcw,
  Accessibility,
  CheckCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cookies } from "next/headers"
import { ScanUserResponseDto } from "@/lib/api/generated/models"
import { RescanButton } from "@/components/ui/rescan-button"
import { ChartCircle } from "@/components/ui/chart-circle"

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

      {/* NOTE: Below are hardcoded mockup components, showing how data could be displayed after a scan. These are supposed to be replaced by modular components. */}

      <div className="grid gap-6 md:grid-cols-2 md:gap-4">
        <div className="space-y-6 rounded-3xl bg-[#F3F6F3] p-6 shadow-sm">
          <h2 className="text-xl font-bold">Website Score</h2>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <ChartCircle percent={Number(amountPassedPercent)} size="large" />
            <div className="space-y-3">
              {Number(amountPassedPercent) >= 95 ? (
                <div className="inline-flex items-center gap-2 rounded-md border border-green-300 bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">
                  WCAG Compliant <CheckCheck className="h-3.5 w-3.5" />
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 rounded-md border border-[#EE6B6E]/30 bg-[#F5D8D8] px-2 py-1 text-xs font-semibold text-[#C83B3B]">
                  Non-compliant <AlertTriangle className="h-3.5 w-3.5" />
                </div>
              )}
              <p className="text-sm text-slate-600">
                About {amountPassedPercent}% of your website&apos;s code is
                considered compliant.
              </p>
              <p className="text-xs text-slate-500">
                Websites with a score below 95% are considered non-compliant
                according to WCAG guidelines.
              </p>
              <Link
                href={`/accessibility-dashboard/${siteId}/issue-review`}
                className="block text-sm font-medium text-slate-800 underline underline-offset-2 hover:text-slate-600"
              >
                Resolve issues in order to improve your Website&apos;s score.
              </Link>
            </div>
          </div>
        </div>
        <div className="space-y-6 rounded-3xl bg-[#F3F6F3] p-6 shadow-sm">
          <h2 className="text-xl font-bold">Learn about regulations</h2>
          <div className="flex flex-col items-start gap-3">
            {/* Hiding this since it wont be used as of now
            <Button
              variant="secondary"
              className="w-64 justify-between rounded-full bg-[#C1D7C1] text-green-900 hover:bg-[#A9CBA9]"
            >
              Estimate Potential Fines <Link2 className="h-4 w-4" />
            </Button>     
            */}
            <Link href={"/wcag"}>
              <Button
                variant="secondary"
                className="w-64 justify-between rounded-full bg-[#C1D7C1] text-green-900 hover:bg-[#A9CBA9]"
              >
                Why WCAG Matters <Accessibility className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="flex items-center gap-4 pt-3">
            <Scale className="h-10 w-10 shrink-0 text-slate-800" />
            <p className="max-w-200 text-sm leading-snug text-slate-600">
              Understanding and adhering to accessibility regulations is not
              just legal; it is smart business.
            </p>
          </div>
        </div>
        <div className="space-y-6 rounded-3xl bg-[#F3F6F3] p-6 shadow-sm">
          <div>
            <h2 className="text-xl font-bold">Issue Severity</h2>
            <p className="mt-1 text-xs text-slate-500">
              Types of issue severity based on potential fines and WCAG impact
            </p>
          </div>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-full border-[6px] border-slate-200">
              <span className="text-xs font-medium text-muted-foreground">
                Chart Area
              </span>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#EE6B6E]" />
                <div>
                  <p className="font-semibold text-slate-900">Critical</p>
                  <p className="text-xs text-slate-500">
                    {severityCounts.critical} issues
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-slate-700" />
                <div>
                  <p className="font-semibold text-slate-900">High</p>
                  <p className="text-xs text-slate-500">
                    {severityCounts.high} issues
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#F4C553]" />
                <div>
                  <p className="font-semibold text-slate-900">Medium</p>
                  <p className="text-xs text-slate-500">
                    {severityCounts.medium} issues
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#8FBC8F]" />
                <div>
                  <p className="font-semibold text-slate-900">Low</p>
                  <p className="text-xs text-slate-500">
                    {severityCounts.low} issues
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-6 rounded-3xl bg-[#F3F6F3] p-6 shadow-sm">
          <div>
            <h2 className="text-xl font-bold">Issue Types</h2>
            <p className="mt-1 text-xs text-slate-500">Types of issues</p>
          </div>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-full border-[6px] border-slate-200">
              <span className="text-xs font-medium text-muted-foreground">
                Chart Area
              </span>
            </div>
            <div className="flex w-full flex-1 flex-col gap-4 text-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-pink-400" />
                  <span className="font-semibold text-slate-900">Type 1</span>
                </div>
                <span className="text-xs text-slate-500">500 issues</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#F4C553]" />
                  <span className="font-semibold text-slate-900">Type 2</span>
                </div>
                <span className="text-xs text-slate-500">333 issues</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#34D399]" />
                  <span className="font-semibold text-slate-900">Type 3</span>
                </div>
                <span className="text-xs text-slate-500">50 issues</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
