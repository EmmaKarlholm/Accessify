"use client"

import { ColumnDef } from "@tanstack/react-table"
import { AxeViolationDto } from "@/lib/api/generated/models"
import { getSeverityClass } from "@/lib/utils"
import issueReferences from "@/lib/axe-core-issue-references.json"

export type AggregatedViolation = AxeViolationDto & { pageCount: number }

export const columns: ColumnDef<AggregatedViolation>[] = [
  {
    accessorKey: "description",
    header: () => (
      <div className="text-left text-xl font-normal text-text-black underline">
        Issue
      </div>
    ),

    cell: ({ row }) => {
      const reference = issueReferences.find(
        r => r.axeCoreRuleID === row.original.id
      )
      return (
        <p className="min-w-1/2 text-wrap underline">
          {reference?.headline || row.original.description}
        </p>
      )
    },
  },
  {
    accessorKey: "id",
    header: () => (
      <div className="text-center text-xl font-normal text-text-black underline">
        Type
      </div>
    ),
    cell: ({ row }) => {
      const reference = issueReferences.find(
        r => r.axeCoreRuleID === row.original.id
      )
      return (
        <div className="text-center">
          {reference?.category || row.original.id}
        </div>
      )
    },
  },
  {
    accessorKey: "pageCount",
    header: () => (
      <div className="text-center text-xl font-normal text-text-black underline">
        Pages
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-center">{row.original.pageCount}</div>
    ),
  },
  {
    accessorKey: "impact",
    header: () => (
      <div className="text-left text-xl font-normal text-text-black underline">
        Severity
      </div>
    ),
    cell: ({ row }) => {
      const impact = row.original.impact
      return (
        <div className={`text-center ${getSeverityClass(impact)}`}>
          {impact}
        </div>
      )
    },
  },
]
