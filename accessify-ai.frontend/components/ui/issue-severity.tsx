"use client"

export function IssueSeverityCard({ critical, high, medium, low }: {
    critical: number,
    high: number,
    medium: number,
    low: number
}) {
    return (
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
                    {critical} issues
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-slate-700" />
                <div>
                  <p className="font-semibold text-slate-900">High</p>
                  <p className="text-xs text-slate-500">
                    {high} issues
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#F4C553]" />
                <div>
                  <p className="font-semibold text-slate-900">Medium</p>
                  <p className="text-xs text-slate-500">
                    {medium} issues
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#8FBC8F]" />
                <div>
                  <p className="font-semibold text-slate-900">Low</p>
                  <p className="text-xs text-slate-500">
                    {low} issues
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )
}