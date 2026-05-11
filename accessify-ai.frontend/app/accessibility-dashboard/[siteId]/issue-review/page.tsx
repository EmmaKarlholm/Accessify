import {
  ScanUserResponseDto,
  AxeViolationDto,
} from "@/lib/api/generated/models"
import { cookies } from "next/headers"
import { columns, AggregatedViolation } from "./columns"
import { DataTable } from "@/components/ui/data-table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { IssuesAccordion } from "@/components/ui/issues-accordion"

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

  const scanData: ScanUserResponseDto[] = await response.json()
  const axeResults = scanData[0]?.axeResults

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
    <div className="w-full">
      <Tabs defaultValue="all-issues" className="w-full">
        <TabsList className="flex h-auto w-full justify-start space-x-2 bg-transparent p-0">
          <TabsTrigger
            value="all-issues"
            className="rounded-t-2xl rounded-b-none border-none bg-[#A5D0A5] px-8 py-3 text-lg font-semibold text-gray-800 data-[state=active]:bg-[#F3F6F3] data-[state=active]:text-black"
          >
            All Issues
          </TabsTrigger>
          <TabsTrigger
            value="issues-by-page"
            className="rounded-t-2xl rounded-b-none border-none bg-[#A5D0A5] px-8 py-3 text-lg font-semibold text-gray-800 data-[state=active]:bg-[#F3F6F3] data-[state=active]:text-black"
          >
            Issues by Page
          </TabsTrigger>
        </TabsList>

        <TabsContent
          value="all-issues"
          className="mt-0 rounded-tr-3xl rounded-b-3xl bg-[#F3F6F3] p-6 shadow-sm"
        >
          <DataTable columns={columns} data={aggregatedViolations} />
        </TabsContent>

        <TabsContent
          value="issues-by-page"
          className="mt-0 rounded-tr-3xl rounded-b-3xl bg-[#F3F6F3] p-6 shadow-sm"
        >
          <IssuesAccordion results={axeResults || []} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
