"use client"

import { ColumnDef } from "@tanstack/react-table"
import { AxeViolationDto } from "@/lib/api/generated/models"

const getSeverityClass = (severity: string | undefined) => {
  const impactColor = {
    critical: "bg-red-600",
    serious: "bg-red-400",
    moderate: "bg-red-200",
    minor: "bg-red-100",
  } as const

  type ImpactType = keyof typeof impactColor
  return severity && severity in impactColor
    ? impactColor[severity as ImpactType]
    : ""
}

export const columns: ColumnDef<AxeViolationDto>[] = [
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
    id: "pages",
    header: () => <div className="text-center text-black">Pages</div>,
    cell: () => <div className="text-center">69</div>,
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
