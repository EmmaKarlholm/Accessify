"use client"

import { PieChart, Pie } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "./chart"

const chartConfig = {
  critical: { label: "Critical", color: "#EE6B6E" },
  high: { label: "High", color: "#334155" },
  medium: { label: "Medium", color: "#F4C553" },
  low: { label: "Low", color: "#8FBC8F" },
} satisfies ChartConfig

export function IssueSeverityCard({
  critical,
  high,
  medium,
  low,
}: {
  critical: number
  high: number
  medium: number
  low: number
}) {
  const chartData = [
    { name: "critical", value: critical, fill: "#EE6B6E" },
    { name: "high", value: high, fill: "#334155" },
    { name: "medium", value: medium, fill: "#F4C553" },
    { name: "low", value: low, fill: "#8FBC8F" },
  ]

  return (
    <div className="space-y-6 rounded-3xl bg-[#F3F6F3] p-6 shadow-sm">
      <div>
        <h2 className="text-xl font-bold">Issue Severity</h2>
        <p className="mt-1 text-xs text-slate-500">
          Types of issue severity based on potential fines and WCAG impact
        </p>
      </div>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <ChartContainer
          config={chartConfig}
          className="aspect-square h-42 w-42 shrink-0"
        >
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius="50%"
              outerRadius="100%"
              strokeWidth={0}
            />
          </PieChart>
        </ChartContainer>
        <div className="grid flex-1 grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#EE6B6E]" />
            <div>
              <p className="font-semibold text-slate-900">Critical</p>
              <p className="text-xs text-slate-500">{critical} issues</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-slate-700" />
            <div>
              <p className="font-semibold text-slate-900">High</p>
              <p className="text-xs text-slate-500">{high} issues</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#F4C553]" />
            <div>
              <p className="font-semibold text-slate-900">Medium</p>
              <p className="text-xs text-slate-500">{medium} issues</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#8FBC8F]" />
            <div>
              <p className="font-semibold text-slate-900">Low</p>
              <p className="text-xs text-slate-500">{low} issues</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}