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
    <div className="bg-ui-soft-reed p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-bold md:hidden">Overview</h2>
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="flex w-full flex-col text-left">
          <div className="mb-6 flex w-full flex-col items-center md:mb-0 md:block md:items-start">
            <h1 className="font-sans text-2xl font-bold tracking-tight text-text-black md:text-3xl">
              Accessify found
              <span className="hidden md:inline"> {violationCount} issues</span>
            </h1>

            <div className="mt-3 inline-flex items-center rounded-lg bg-issue-pink px-4 py-1.5 md:hidden">
              <span className="text-base font-bold">
                {violationCount} issues
              </span>
            </div>
          </div>
          <p className="mt-1 text-sm font-medium text-ui-grey-text">
            {baseUrl}
          </p>
          <p className="mb-4 text-xs text-ui-grey-text md:mb-0">
            Scan finalized{" "}
            {scanDateTime
              ? new Date(scanDateTime).toLocaleString("en-SE", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })
              : "N/A"}
          </p>
        </div>
        <div className="flex-col items-end gap-2 md:flex">
          <RescanButton
            siteId={siteId}
            initialErrorMessage={rescanErrorMessage}
          />
        </div>
      </div>
    </div>
  )
}
