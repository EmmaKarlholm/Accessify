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

type AxeResult = NonNullable<ScanUserResponseDto["axeResults"]>[number]

export function IssuesAccordion({ results }: { results: AxeResult[] }) {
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
      <div className="flex h-64 items-center justify-center text-gray-500">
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
            <AccordionTrigger className="py-4 text-[24px] font-semibold text-gray-900 hover:no-underline">
              {pageResult.url || `Scanned Page ${startIndex + index + 1}`}
            </AccordionTrigger>

            <AccordionContent className="pt-2 pb-6">
              <div className="mb-4 grid grid-cols-[1fr_150px_120px] gap-4 border-b-2 border-gray-200 px-2 pb-2">
                <div className="font-semibold text-gray-900 underline decoration-2 underline-offset-4">
                  Issue
                </div>
                <div className="text-center font-semibold text-gray-900 underline decoration-2 underline-offset-4">
                  Type
                </div>
                <div className="text-center font-semibold text-gray-900 underline decoration-2 underline-offset-4">
                  Severity
                </div>
              </div>

              <div className="space-y-6 px-2">
                {pageResult.violations!.map((violation, vIndex) => (
                  <div
                    key={vIndex}
                    className="grid grid-cols-[1fr_150px_120px] items-center gap-4"
                  >
                    <p className="text-wrap text-gray-700 underline decoration-gray-300 underline-offset-4">
                      {violation.description}
                    </p>
                    <div className="text-center text-gray-600">
                      {violation.id}
                    </div>
                    <div
                      className={`text-center ${getSeverityClass(violation.impact)}`}
                    >
                      {violation.impact}
                    </div>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="mt-4 flex items-center justify-between border-t border-gray-200 py-4">
        <p className="text-sm text-gray-600">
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
