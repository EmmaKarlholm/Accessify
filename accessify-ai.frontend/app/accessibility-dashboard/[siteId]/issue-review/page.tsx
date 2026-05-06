import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table"

export default async function IssueReviewPage({
  params,
}: {
  params: Promise<{ siteId: string }>
}) {
  const { siteId } = await params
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
            {/* Dynamic loading of issues' titles. Currently this is just hardcoded to match figma design! Nyehe >:3 */}
            <TableCell className="font-medium underline">
              Text Alternatives
            </TableCell>
            <TableCell className="text-right">Images</TableCell>
            <TableCell className="text-center">1</TableCell>
            <TableCell className="text-red-800 bg-red-200 text-center">Kirkical</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  )
}
