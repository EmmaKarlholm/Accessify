"use client"

import { ColumnDef } from "@tanstack/react-table"
import { AxeViolationDto } from "@/lib/api/generated/models"

const getSeverityClass = (severity: string | undefined) => {
  const baseClasses =
    "rounded-full px-3 py-1 text-sm font-medium inline-block w-24 text-center capitalize"

  const impactStyles = {
    critical: "bg-[#FADBD8] text-[#78281F]",
    serious: "bg-[#FDEBD0] text-[#7E5109]",
    moderate: "bg-[#FCF3CF] text-[#7D6608]",
    minor: "bg-[#D5F5E3] text-[#145A32]",
  } as const

  type ImpactType = keyof typeof impactStyles
  const style =
    severity && severity in impactStyles
      ? impactStyles[severity as ImpactType]
      : "bg-gray-100 text-gray-800"
  return `${baseClasses} ${style}`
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
