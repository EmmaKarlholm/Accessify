"use client"

import { useState } from "react"
import { ScanUserResponseDto } from "@/lib/api/generated/models"
import { getSeverityClass } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import issueReference from "@/lib/axe-core-issue-references.json"
import { severityOrder } from "@/components/ui/issue-tabs"

type AxeResult = NonNullable<ScanUserResponseDto["axeResults"]>[number]
type AxeViolation = NonNullable<AxeResult["violations"]>[number]

export function IssuesAccordion({
  results,
  onViolationClick,
}: {
  results: AxeResult[]
  onViolationClick?: (
    violation: AxeViolation,
    pageViolations: AxeViolation[],
    pageUrl: string
  ) => void
}) {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  const validResults = results.filter(
    page => page.violations && page.violations.length > 0
  )

  const totalPages = Math.ceil(validResults.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentItems = validResults.slice(startIndex, startIndex + itemsPerPage)

  if (validResults.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p className="text-lg">No issues found on any pages!</p>
      </div>
    )
  }

  return (
    <div>
      <Accordion type="multiple" className="w-full space-y-4">
        {currentItems.map((pageResult, index) => (
          <AccordionItem
            key={startIndex + index}
            value={`page-${startIndex + index}`}
            className="border-none bg-transparent"
          >
            <AccordionTrigger className="py-4 text-[24px] font-semibold hover:no-underline">
              {pageResult.url || `Scanned Page ${startIndex + index + 1}`}
            </AccordionTrigger>

            <AccordionContent className="pt-2 pb-6">
              <div className="mb-4 grid grid-cols-[1fr_150px_120px] gap-4 px-2 pb-2">
                <div className="text-xl font-normal text-text-black underline underline-offset-2">
                  Issue
                </div>
                <div className="text-center text-xl font-normal text-text-black underline underline-offset-2">
                  Type
                </div>
                <div className="text-center text-xl font-normal text-text-black underline underline-offset-2">
                  Severity
                </div>
              </div>

              <div className="space-y-2">
                {(() => {
                  const sorted = [...pageResult.violations!].sort(
                    (oneViolation, anotherViolation) =>
                      (severityOrder[oneViolation.impact ?? ""] ?? 4) -
                      (severityOrder[anotherViolation.impact ?? ""] ?? 4)
                  )
                  return sorted.map((violation, vIndex) => {
                    const reference = issueReference.find(
                      r => r.axeCoreRuleID === violation.id
                    )
                    return (
                      <div
                        key={vIndex}
                        className={
                          onViolationClick
                            ? "grid cursor-pointer grid-cols-[1fr_150px_120px] items-center gap-4 py-2 hover:bg-ui-frog-green"
                            : "grid grid-cols-[1fr_150px_120px] items-center gap-4 py-2"
                        }
                        onClick={() =>
                          onViolationClick?.(
                            violation,
                            pageResult.violations!,
                            pageResult.url || ""
                          )
                        }
                      >
                        <div className="text-wrap self-center text-text-dark underline underline-offset-2">
                          {reference?.headline || violation.description}
                        </div>
                        <div className="text-center text-text-dark">
                          {reference?.category || violation.id}
                        </div>
                        <div className="flex justify-center">

                        <div
                          className={`${getSeverityClass(violation.impact)}`}
                        >
                          {violation.impact}
                        </div>
                        </div>
                      </div>
                    )
                  })
                })()}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="mt-4 flex items-center justify-between py-4">
        <p className="text-sm">
          Showing {startIndex + 1} to{" "}
          {Math.min(startIndex + itemsPerPage, validResults.length)} of{" "}
          {validResults.length} pages
        </p>
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
