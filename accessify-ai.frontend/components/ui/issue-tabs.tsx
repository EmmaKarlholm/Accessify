"use client"

import { useSearchParams } from "next/navigation"
import { useRouter } from "next/navigation"
import {
  ScanUserResponseDto,
  AxeViolationDto,
} from "@/lib/api/generated/models"
import { useState, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DataTable } from "@/components/ui/data-table"
import { IssuesAccordion } from "@/components/ui/issues-accordion"
import { SingularIssueView } from "@/components/ui/singular-issue"
import { SingularIssuePageView } from "@/components/ui/singular-issue-page"
import {
  columns,
  AggregatedViolation,
} from "@/app/accessibility-dashboard/[siteId]/issue-review/columns"

type AxeResult = NonNullable<ScanUserResponseDto["axeResults"]>[number]
type AxeViolation = NonNullable<AxeResult["violations"]>[number]

export const severityOrder: Record<string, number> = {
  critical: 0,
  serious: 1,
  moderate: 2,
  minor: 3,
} as const

export function IssueTabs({
  aggregatedViolations,
  axeResults,
}: {
  aggregatedViolations: AggregatedViolation[]
  axeResults: AxeResult[]
}) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const activeTab = searchParams.get("tab") ?? "all-issues"

  const sortedViolations = [...aggregatedViolations].sort(
    (oneViolation, anotherViolation) =>
      (severityOrder[oneViolation.impact ?? ""] ?? 4) -
      (severityOrder[anotherViolation.impact ?? ""] ?? 4)
  )

  // -= All Issues state =-
  const [selectedIssueDesc, setSelectedIssueDesc] = useState<string | null>(
    null
  )

  // -= Issues by Page state =-
  const [selectedPageViolation, setSelectedPageViolation] =
    useState<AxeViolation | null>(null)
  const [currentPageViolations, setCurrentPageViolations] = useState<
    AxeViolation[]
  >([])
  const [currentPageUrl, setCurrentPageUrl] = useState<string | null>(null)

  useEffect(() => {
    if (selectedIssueDesc) {
      document.title = `Fix: ${selectedIssueDesc} | Accessify`
    } else if (selectedPageViolation) {
      document.title = `Fix: ${selectedPageViolation.description} | Accessify`
    } else if (activeTab === "all-issues") {
      document.title = "All Issues | Accessify"
    } else if (activeTab === "issues-by-page") {
      document.title = "Issues by Page | Accessify"
    }
  }, [activeTab, selectedIssueDesc, selectedPageViolation])

  // -= All Issues singular view =-
  const selectedIssue = sortedViolations.find(
    v => v.description === selectedIssueDesc
  )
  const currentIndex = sortedViolations.findIndex(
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
            sortedViolations[currentIndex - 1]?.description || null
          )
        }
        onNext={() =>
          setSelectedIssueDesc(
            sortedViolations[currentIndex + 1]?.description || null
          )
        }
        hasPrev={currentIndex > 0}
        hasNext={currentIndex < sortedViolations.length - 1}
      />
    )
  }

  const sortedPageViolations = [...currentPageViolations].sort(
    (oneViolation, anotherViolation) =>
      (severityOrder[oneViolation.impact ?? ""] ?? 4) -
      (severityOrder[anotherViolation.impact ?? ""] ?? 4)
  )
  // -= Issues by Page singular view =-
  const pageViolationIndex = sortedPageViolations.findIndex(
    v => v.description === selectedPageViolation?.description
  )

  if (selectedPageViolation) {
    return (
      <SingularIssuePageView
        violation={selectedPageViolation}
        pageUrl={currentPageUrl || ""}
        onBack={() => setSelectedPageViolation(null)}
        onPrev={() =>
          setSelectedPageViolation(
            sortedPageViolations[pageViolationIndex - 1] || null
          )
        }
        onNext={() =>
          setSelectedPageViolation(
            sortedPageViolations[pageViolationIndex + 1] || null
          )
        }
        hasPrev={pageViolationIndex > 0}
        hasNext={pageViolationIndex < currentPageViolations.length - 1}
      />
    )
  }

  return (
    <Tabs
      value={activeTab}
      onValueChange={tab => router.push(`?tab=${tab}`)}
      className="w-full"
    >
        <TabsList className="mb-4 flex h-auto w-fill justify-start space-x-2 bg-transparent p-0">
        <TabsTrigger
          value="all-issues"
          className="rounded-full border border-brand-accent bg-brand-primary px-6 py-2 text-sm font-semibold text-text-black hover:bg-btn-secondary-hover data-[state=active]:bg-ui-moss-green data-[state=active]:text-text-black"
        >
          All Issues
        </TabsTrigger>
        <TabsTrigger
          value="issues-by-page"
          className="rounded-full border border-brand-accent bg-brand-primary px-6 py-2 text-sm font-semibold text-text-black hover:bg-btn-secondary-hover data-[state=active]:bg-ui-moss-green data-[state=active]:text-text-black"
        >
          Issues by Page
        </TabsTrigger>
      </TabsList>

      <TabsContent
        value="all-issues"
        className="mt-0 rounded-3xl bg-ui-soft-reed p-6 shadow-sm"
      >
        <DataTable
          columns={columns}
          data={sortedViolations}
          onRowClick={row => setSelectedIssueDesc(row.description || null)}
        />
      </TabsContent>

      <TabsContent
        value="issues-by-page"
        className="mt-0 rounded-3xl bg-ui-soft-reed p-6 shadow-sm"
      >
        <IssuesAccordion
          results={axeResults || []}
          onViolationClick={(violation, pageViolations, pageUrl) => {
            setSelectedPageViolation(violation)
            setCurrentPageViolations(pageViolations)
            setCurrentPageUrl(pageUrl)
          }}
        />
      </TabsContent>
    </Tabs>
  )
}
