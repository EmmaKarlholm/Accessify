"use client"

import {
  ScanUserResponseDto,
  AxeViolationDto,
} from "@/lib/api/generated/models"
import { useState, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DataTable } from "@/components/ui/data-table"
import { IssuesAccordion } from "@/components/ui/issues-accordion"
import { SingularIssueView } from "@/components/ui/singular-issue"
import {
  columns,
  AggregatedViolation,
} from "@/app/accessibility-dashboard/[siteId]/issue-review/columns"

type AxeResult = NonNullable<ScanUserResponseDto["axeResults"]>[number]

export function IssueTabs({
  aggregatedViolations,
  axeResults,
}: {
  aggregatedViolations: AggregatedViolation[]
  axeResults: AxeResult[]
}) {
  const [activeTab, setActiveTab] = useState("all-issues")
  const [selectedIssueDesc, setSelectedIssueDesc] = useState<string | null>(
    null
  )

  useEffect(() => {
    if (selectedIssueDesc) {
      document.title = `Fix: ${selectedIssueDesc} | Accessify`
    } else if (activeTab === "all-issues") {
      document.title = "All Issues | Accessify"
    } else if (activeTab === "issues-by-page") {
      document.title = "Issues by Page | Accessify"
    }
  }, [activeTab, selectedIssueDesc])

  const selectedIssue = aggregatedViolations.find(
    v => v.description === selectedIssueDesc
  )
  const currentIndex = aggregatedViolations.findIndex(
    v => v.description === selectedIssueDesc
  )

  const affectedUrls = axeResults
    .filter(page =>
      page.violations?.some(
        (v: AxeViolationDto) => v.description === selectedIssueDesc
      )
    )
    .map(page => page.url || "Unknown Page")

  if (selectedIssueDesc && selectedIssue) {
    return (
      <SingularIssueView
        issue={selectedIssue}
        affectedUrls={affectedUrls}
        onBack={() => setSelectedIssueDesc(null)}
        onPrev={() =>
          setSelectedIssueDesc(
            aggregatedViolations[currentIndex - 1]?.description || null
          )
        }
        onNext={() =>
          setSelectedIssueDesc(
            aggregatedViolations[currentIndex + 1]?.description || null
          )
        }
        hasPrev={currentIndex > 0}
        hasNext={currentIndex < aggregatedViolations.length - 1}
      />
    )
  }

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className="flex h-auto w-full justify-start space-x-2 bg-transparent p-0">
        <TabsTrigger
          value="all-issues"
          className="rounded-t-2xl rounded-b-none border-none bg-ui-moss-green px-8 py-3 text-lg font-semibold text-text-black data-[state=active]:bg-ui-white data-[state=active]:text-black"
        >
          All Issues
        </TabsTrigger>
        <TabsTrigger
          value="issues-by-page"
          className="rounded-t-2xl rounded-b-none border-none bg-ui-moss-green px-8 py-3 text-lg font-semibold text-text-black data-[state=active]:bg-ui-white data-[state=active]:text-black"
        >
          Issues by Page
        </TabsTrigger>
      </TabsList>

      <TabsContent
        value="all-issues"
        className="mt-0 rounded-tr-3xl rounded-b-3xl bg-ui-soft-reed p-6 shadow-sm"
      >
        <DataTable
          columns={columns}
          data={aggregatedViolations}
          onRowClick={row => setSelectedIssueDesc(row.description || null)}
        />
      </TabsContent>

      <TabsContent
        value="issues-by-page"
        className="mt-0 rounded-tr-3xl rounded-b-3xl bg-ui-soft-reed p-6 shadow-sm"
      >
        <IssuesAccordion results={axeResults || []} />
      </TabsContent>
    </Tabs>
  )
}
