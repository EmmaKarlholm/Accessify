import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table"
import {
  ScanUserResponseDto,
  AxeViolationDto,
  AxeResultDto,
} from "@/lib/api/generated/models"

import { cookies } from "next/headers"
import { string } from "zod"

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

  console.log(response)
  const scanData: ScanUserResponseDto[] = await response.json()
  const axeResults = scanData[0].axeResults

  const getSeverityClass = (severity: string | undefined) => {
    const impactColor = {
      critical: "bg-red-600",
      serious: "bg-red-400",
      moderate: "bg-red-200",
      minor: "bg-red-100",
    } as const

    type impactType = keyof typeof impactColor

    return impactColor[severity as impactType]
  }

  return (
    <div className=" rounded-3xl bg-[#F3F6F3] p-6 shadow-sm">
      <Table>
        <TableHeader>
          <TableRow className="underline">
            <TableHead className="min-w-1/2 text-black">Issue</TableHead>
            <TableHead className="text-center text-black">Type</TableHead>
            <TableHead className="text-center text-black">Pages</TableHead>
            <TableHead className="text-center text-black">Severity</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="overflow-scroll">
          {axeResults?.map(x =>
            x.violations?.map(violationResult => (
              <TableRow className="border-none" key={violationResult.id}>
                <TableCell>
                  <p className="min-w-1/2 text-wrap">
                    {violationResult.description}
                  </p>
                </TableCell>
                <TableCell className="text-center">
                  {violationResult.id}
                </TableCell>
                <TableCell className="text-center">69</TableCell>
                <TableCell
                  className={`text-center ${getSeverityClass(violationResult.impact)}`}
                >
                  {violationResult.impact}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
