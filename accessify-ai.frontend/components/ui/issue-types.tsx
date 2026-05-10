//THIS COMPONENT IS RIGHT NOW HARD CODED AND NEEDS TO BE FILLED WITH REAL DATA
export function IssueTypesCard() {
    return (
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
    )
}