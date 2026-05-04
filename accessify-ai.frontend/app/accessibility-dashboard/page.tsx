import Link from "next/link"
import { Download, AlertTriangle, Scale, Zap, RefreshCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AccessibilityDashboardPage() {
  return (
    <div className="space-y-12">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
        <div>
          <h1 className="font-sans text-3xl font-bold tracking-tight text-slate-900">
            Accessify found 6,969 issues
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-600">
            www.ZoinksScoob.com
          </p>
          <p className="text-xs text-slate-500">
            Scan finalized September 11, 2001, 13:37
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            variant="outline"
            className="gap-2 rounded-full border-slate-300 bg-transparent text-slate-700 hover:bg-slate-200"
          >
            <RefreshCcw className="h-4 w-4" /> Rescan
          </Button>
          <Button
            variant="outline"
            className="gap-2 rounded-full border-slate-300 bg-transparent text-slate-700 hover:bg-slate-200"
          >
            <Scale className="h-4 w-4" /> Save website
          </Button>
          <Button
            variant="outline"
            className="gap-2 rounded-full border-slate-300 bg-transparent text-slate-700 hover:bg-slate-200"
          >
            <Download className="h-4 w-4" /> Download Scan
          </Button>
        </div>
      </div>

      <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
        <div className="space-y-6">
          <h2 className="text-xl font-bold">Website Score</h2>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-full border-10 border-slate-200 border-t-rose-400">
              <div className="text-3xl font-bold text-slate-900">25%</div>
            </div>
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-md bg-rose-100 px-2 py-1 text-xs font-semibold text-rose-700">
                Non-compliant <AlertTriangle className="h-3.5 w-3.5" />
              </div>
              <p className="text-sm text-slate-600">
                Only about 25% of your website&apos;s code is considered
                compliant.
              </p>
              <p className="text-xs text-slate-500">
                Websites with a score below 95% are considered non-compliant
                according to WCAG guidelines.
              </p>
              <Link
                href="/dashboard/issue-review"
                className="text-sm font-medium text-slate-800 underline underline-offset-2 hover:text-slate-600"
              >
                Resolve issues in order to improve your Website&apos;s score.
              </Link>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <h2 className="text-xl font-bold">Learn about regulations</h2>
          <div className="flex flex-col items-start gap-3">
            <Button
              variant="secondary"
              className="w-64 justify-between rounded-full bg-[#C1D7C1] text-green-900 hover:bg-[#A9CBA9]"
            >
              Estimate Potential Fines
              <Scale className="h-4 w-4" />
            </Button>
            <Button
              variant="secondary"
              className="w-64 justify-between rounded-full bg-[#C1D7C1] text-green-900 hover:bg-[#A9CBA9]"
            >
              Why WCAG Matters
              <Zap className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-6 flex items-center gap-4">
            <Scale className="h-12 w-12 text-slate-800" />
            <p className="max-w-50 text-sm leading-snug text-slate-600">
              Understanding and adhering to accessibility regulations is not
              just legal; it is smart business.
            </p>
          </div>
        </div>
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold">Issue Severity</h2>
            <p className="mt-1 text-xs text-slate-500">
              Types of issue severity based on potential fines and WCAG impact
            </p>
          </div>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-full border-[6px] border-slate-200"></div>
            <div className="grid flex-1 grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <div>
                  <p className="font-semibold text-slate-900">Critical</p>
                  <p className="text-xs text-slate-500">500 issues</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-slate-700" />
                <div>
                  <p className="font-semibold text-slate-900">High</p>
                  <p className="text-xs text-slate-500">333 issues</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <div>
                  <p className="font-semibold text-slate-900">Medium</p>
                  <p className="text-xs text-slate-500">50 issues</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-green-300" />
                <div>
                  <p className="font-semibold text-slate-900">Low</p>
                  <p className="text-xs text-slate-500">Low issues</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold">Issue Types</h2>
            <p className="mt-1 text-xs text-slate-500">Types of issues</p>
          </div>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-full border-[6px] border-slate-200"></div>
            <div className="grid w-full flex-1 grid-cols-1 gap-4 text-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-pink-400" />
                  <span className="font-semibold text-slate-900">Type 1</span>
                </div>
                <span className="text-xs text-slate-500">500 issues</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-amber-300" />
                  <span className="font-semibold text-slate-900">Type 2</span>
                </div>
                <span className="text-xs text-slate-500">333 issues</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-green-400" />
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
