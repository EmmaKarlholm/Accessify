import {
  ScanUserResponseDto,
  AxeViolationDto,
} from "@/lib/api/generated/models"
import { cookies } from "next/headers"
import { columns, AggregatedViolation } from "./columns"
import { DataTable } from "@/components/ui/data-table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getSeverityClass } from "@/lib/utils"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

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
        const safeId = violation.id || "unknown issue"

        if (!acc[safeId]) {
          acc[safeId] = { ...violation, pageCount: 1 }
        } else {
          acc[safeId].pageCount += 1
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
          <Accordion type="multiple" className="w-full space-y-4">
            {axeResults?.map((pageResult, index) => {
              if (!pageResult.violations || pageResult.violations.length === 0)
                return null

              return (
                <AccordionItem
                  key={index}
                  value={`page-${index}`}
                  className="border-none bg-transparent"
                >
                  <AccordionTrigger className="py-4 text-2xl font-bold text-gray-900 hover:no-underline">
                    {pageResult.url || `Scanned Page ${index + 1}`}
                  </AccordionTrigger>

                  <AccordionContent className="pt-2 pb-6">
                    <div className="mb-4 grid grid-cols-[1fr_150px_120px] gap-4 border-b-2 border-gray-200 px-2 pb-2">
                      <div className="font-semibold text-gray-900 underline decoration-2 underline-offset-4">
                        Issue
                      </div>
                      <div className="text-center font-semibold text-gray-900 underline decoration-2 underline-offset-4">
                        Type
                      </div>
                      <div className="text-center font-semibold text-gray-900 underline decoration-2 underline-offset-4">
                        Severity
                      </div>
                    </div>
                    <div className="space-y-6 px-2">
                      {pageResult.violations.map((violation, vIndex) => (
                        <div
                          key={vIndex}
                          className="grid grid-cols-[1fr_150px_120px] items-center gap-4"
                        >
                          <p className="text-wrap text-gray-700 underline decoration-gray-300 underline-offset-4">
                            {violation.description}
                          </p>
                          <div className="text-center text-gray-600">
                            {violation.id}
                          </div>
                          <div
                            className={`text-center ${getSeverityClass(
                              violation.impact
                            )}`}
                          >
                            {violation.impact}
                          </div>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              )
            })}
          </Accordion>
        </TabsContent>
      </Tabs>
    </div>
  )
}
