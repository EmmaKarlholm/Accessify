import { AlertOctagon, CheckCheck } from "lucide-react"
import { ChartCircle } from "./chart-circle"
import Link from "next/link"

export function WebsiteScoreCard({
  amountPassedPercent,
  siteId,
}: {
  amountPassedPercent: number
  siteId: string
}) {
  return (
    <div className="space-y-6 rounded-2xl bg-transparent p-6 md:rounded-none md:bg-ui-soft-reed">
      <h2 className="text-[21px] font-bold md:text-2xl">Website Score</h2>
      <div className="flex flex-row gap-6 sm:items-center">
        <div className="xl:hidden">
          <ChartCircle percent={Number(amountPassedPercent)} size="small" />
        </div>
        <div className="hidden xl:block">
          <ChartCircle percent={Number(amountPassedPercent)} size="large" />
        </div>

        <div className="space-y-3">
          {Number(amountPassedPercent) >= 95 ? (
            <div className="inline-flex items-center gap-2 rounded-md border border-ui-forest-green bg-score-sage px-2 py-1 text-xs font-semibold text-green-700">
              WCAG Compliant <CheckCheck className="h-3.5 w-3.5" />
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 rounded-md border border-issue-critical bg-issue-pink px-2 py-1 text-xs font-semibold text-issue-critical">
              Non-compliant <AlertOctagon className="h-3.5 w-3.5" />
            </div>
          )}
          <p className="hidden text-xs text-ui-grey-text xl:block">
            About {amountPassedPercent}% of your website&apos;s code is
            considered compliant.
          </p>
          <p className="text-xs text-ui-grey-text">
            Websites with a score below 95% are considered non-compliant
            according to WCAG guidelines.
          </p>
          <p className="lock text-xs text-ui-grey-text">
            <Link
              href={`/accessibility-dashboard/${siteId}/issue-review`}
              className="underline underline-offset-2 hover:text-slate-600"
            >
              Resolve issues
            </Link>{" "}
            in order to improve your Website&apos;s score.
          </p>
        </div>
      </div>
    </div>
  )
}
