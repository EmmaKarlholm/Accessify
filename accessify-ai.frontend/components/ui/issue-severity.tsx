"use client"

import { PieChart, Pie } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "./chart"

const chartConfig = {
  critical: { label: "Critical", color: "var(--color-pie-lily-bush)" },
  high: { label: "High", color: "var(--color-ui-grey-text)" },
  medium: { label: "Medium", color: "var(--color-pie-amber)" },
  low: { label: "Low", color: "var(--color-pie-olive)" },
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
    { name: "critical", value: critical, fill: "var(--color-pie-lily-bush)" },
    { name: "high", value: high, fill: "var(--color-ui-grey-text)" },
    { name: "medium", value: medium, fill: "var(--color-pie-amber)" },
    { name: "low", value: low, fill: "var(--color-pie-olive)" },
  ]

  return (
    <div className="space-y-6 rounded-2xl bg-ui-soft-reed p-6 md:bg-transparent">
      <div>
        <h2 className="text-[21px] font-bold text-text-black md:text-2xl">
          Issue Severity
        </h2>
        <p className="mt-1 text-xs text-ui-grey-text">
          Types of issue severity based on potential fines and WCAG impact
        </p>
      </div>
      <div className="flex flex-row gap-4 sm:items-center">
        <ChartContainer
          config={chartConfig}
          className="aspect-square h-43.75 w-43.75 shrink-0 2xl:h-70.25 2xl:w-70.25"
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
        <div className="grid flex-1 grid-cols-1 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-pie-lily-bush" />
            <div>
              <p className="font-semibold text-ui-grey-text">Critical</p>
              <p className="text-xs text-ui-grey-text">{critical} issues</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-ui-grey-text" />
            <div>
              <p className="font-semibold text-ui-grey-text">High</p>
              <p className="text-xs text-ui-grey-text">{high} issues</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-pie-amber" />
            <div>
              <p className="font-semibold text-ui-grey-text">Medium</p>
              <p className="text-xs text-ui-grey-text">{medium} issues</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-pie-olive" />
            <div>
              <p className="font-semibold text-ui-grey-text">Low</p>
              <p className="text-xs text-ui-grey-text">{low} issues</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}