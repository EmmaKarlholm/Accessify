import {
  ScanUserResponseDto,
  AxeViolationDto,
} from "@/lib/api/generated/models"
import { cookies } from "next/headers"
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"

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

  return (
    <div className="rounded-3xl bg-[#F3F6F3] p-6 shadow-sm">
      <DataTable columns={columns} data={flatViolations} />
    </div>
  )
}
