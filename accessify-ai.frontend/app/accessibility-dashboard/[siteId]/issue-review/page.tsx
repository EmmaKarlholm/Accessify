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

export default async function IssueReviewPage({
  params,
}: {
  params: Promise<{ siteId: string }>
}) {
  const { siteId } = await params

  const proxyUrl = process.env.PROXY_HTTPS
  const response = await fetch(
    `${proxyUrl}/api/scans/me?UserWebsiteIds=${siteId}&Limit=1`,
    {
      cache: "no-store",
    }
  )
  const scanData: ScanUserResponseDto = await response.json()


  return (
    <div className="rounded-3xl bg-[#F3F6F3] p-6 shadow-sm">
      <Table>
        <TableHeader>
          <TableRow className="underline">
            <TableHead className="min-w-1/2 text-black">Issue</TableHead>
            <TableHead className="text-center text-black">Type</TableHead>
            <TableHead className="text-center text-black">Pages</TableHead>
            <TableHead className="text-center text-black">Severity</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium underline">
              Text Alternatives
            </TableCell>
            <TableCell className="text-right">Images</TableCell>
            <TableCell className="text-center">1</TableCell>
            <TableCell className="bg-red-200 text-center text-red-800">
              Kirkical
            </TableCell>
          </TableRow>
          {scanData.axeResults?.map(result =>
            result.violations?.map(violationResult => (
              <TableRow key={violationResult.id}>
                <TableCell>{violationResult.description}</TableCell>
                <TableCell>{violationResult.tags}</TableCell>
                <TableCell>69</TableCell>
                <TableCell>{violationResult.impact}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
