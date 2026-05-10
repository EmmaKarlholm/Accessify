import { RefreshCcw } from "lucide-react";
import { Button } from "./button";
import { RescanButton } from "./rescan-button";

export function GeneralDataCard({ violationCount, baseUrl, siteId, scanDateTime }: {
    violationCount: number,
    baseUrl: string,
    siteId: string
    scanDateTime: string
}) {
    return (
        <div className="rounded-3xl bg-[#F3F6F3] p-6 shadow-sm">
        <h2 className="mb-6 text-xl font-bold text-slate-900 md:hidden">
          Overview
        </h2>
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="flex w-full flex-col text-left">
            <div className="mb-6 flex w-full flex-col items-center md:mb-0 md:block md:items-start">
              <h1 className="font-sans text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                Accessify found
                <span className="hidden md:inline">
                  {" "}
                  {violationCount} issues
                </span>
              </h1>

              <div className="mt-3 inline-flex items-center rounded-lg bg-[#EFC5C5] px-4 py-1.5 md:hidden">
                <span className="text-base font-bold text-slate-900">
                  {violationCount} issues
                </span>
              </div>
            </div>
            <p className="mt-1 text-sm font-medium text-slate-800">
              {baseUrl}
            </p>
            <p className="mb-4 text-xs text-slate-600 md:mb-0">
              Scan finalized{" "}
              {scanDateTime
                ? new Date(scanDateTime).toLocaleString("en-SE", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })
                : "N/A"}
            </p>
            <Button className="w-fit gap-2 rounded-full bg-[#8FBC8F] font-bold text-slate-900 hover:bg-[#7DAA7D] md:hidden">
              Rescan <RefreshCcw className="h-4 w-4" />
            </Button>
          </div>
          <div className="hidden flex-col items-end gap-2 md:flex">
            <RescanButton siteId={siteId} />
            {/*TODO: Add rescan functionality to RescanButton */}
            {/* This button does not make sense right now since the user already has the website saved
            <Button
              variant="outline"
              className="w-fit rounded-full border-slate-400 bg-transparent pr-3 pl-4 text-slate-800 hover:bg-slate-100"
            >
              Save website <Bookmark className="ml-2 h-4 w-4" />
            </Button>
            */}
            {/* This button does not make sense right now since the user already has the website saved
            <Button
              variant="outline"
              className="w-fit rounded-full border-slate-400 bg-transparent pr-3 pl-4 text-slate-800 hover:bg-slate-100"
            >
              Download Scan <Download className="ml-2 h-4 w-4" />
            </Button>
            */}
          </div>
        </div>
      </div>
    )
}