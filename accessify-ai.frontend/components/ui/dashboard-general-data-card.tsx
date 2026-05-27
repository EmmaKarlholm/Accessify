import { RescanButton } from "./rescan-button"

export function GeneralDataCard({
  violationCount,
  baseUrl,
  siteId,
  scanDateTime,
  rescanErrorMessage,
}: {
  violationCount: number
  baseUrl: string
  siteId: string
  scanDateTime: string
  rescanErrorMessage?: string | null
}) {
  return (
    <div className="rounded-2xl bg-ui-soft-reed p-4 shadow-sm md:rounded-b-none">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="flex w-full flex-col text-left">
          <div className="mb-4 flex w-full flex-col items-center gap-6 md:mb-0 md:block md:items-start">
            <h1 className="text-[21px] font-medium md:text-[28px] md:font-bold">
              Accessify found
              <span className="hidden text-[17px] font-bold md:inline md:text-[28px]">
                {" "}
                {violationCount} issues
              </span>
            </h1>

            <div className="inline-flex items-center rounded-lg bg-issue-pink px-4 py-1.5 md:hidden">
              <span className="text-base font-bold">
                {violationCount} issues
              </span>
            </div>
          </div>
          <p className="mt-2 mb-2 text-xs font-normal md:text-sm md:text-muted-foreground">
            {baseUrl}
          </p>
          <p className="text-xs font-normal md:text-sm md:text-muted-foreground">
            Scan finalized{" "}
            {scanDateTime
              ? new Date(scanDateTime).toLocaleString("en-SE", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })
              : "N/A"}
          </p>
        </div>
        <div className="hidden flex-col items-end gap-2 md:block">
          <RescanButton
            siteId={siteId}
            initialErrorMessage={rescanErrorMessage}
          />
        </div>
      </div>
    </div>
  )
}
