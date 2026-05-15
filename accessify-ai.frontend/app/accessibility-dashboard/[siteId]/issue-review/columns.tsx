"use client"

import { ColumnDef } from "@tanstack/react-table"
import { AxeViolationDto } from "@/lib/api/generated/models"
import { getSeverityClass } from "@/lib/utils"

export type AggregatedViolation = AxeViolationDto & { pageCount: number }

export const columns: ColumnDef<AggregatedViolation>[] = [
  {
    accessorKey: "description",
    header: "Issue",
    cell: ({ row }) => (
      <p className="min-w-1/2 text-wrap">{row.original.description}</p>
    ),
  },
  {
    accessorKey: "id",
    header: () => <div className="text-center text-black">Type</div>,
    cell: ({ row }) => <div className="text-center">{row.original.id}</div>,
  },
  {
    accessorKey: "pageCount",
    header: () => <div className="text-center text-black">Pages</div>,
    cell: ({ row }) => (
      <div className="text-center">{row.original.pageCount}</div>
    ),
  },
  {
    accessorKey: "impact",
    header: () => <div className="text-center text-black">Severity</div>,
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
