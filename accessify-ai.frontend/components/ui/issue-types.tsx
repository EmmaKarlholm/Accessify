"use client"

import { PieChart, Pie } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "./chart"

const colors = [
  "var(--color-pie-olive)",
  "var(--color-pie-dull-red)",
  "var(--color-pie-amber)",
]

type IssueType = {
  id: string
  count: number
}

export function IssueTypesCard({ issueTypes }: { issueTypes: IssueType[] }) {
  const chartData = issueTypes.map((item, index) => ({
    name: item.id,
    value: item.count,
    fill: colors[index],
  }))

  const ChartConfig = Object.fromEntries(
    issueTypes.map((item, index) => [
      item.id,
      { label: item.id, color: colors[index] },
    ])
  ) satisfies ChartConfig

  return (
    <div className="space-y-6 rounded-2xl bg-ui-soft-reed p-6 md:bg-transparent">
      <div>
        <h2 className="text-[21px] font-bold text-text-black md:text-2xl">
          Issue Types
        </h2>
        <p className="mt-1 text-xs text-ui-grey-text">Types of issues</p>
      </div>
      <div className="flex flex-row gap-4 sm:items-center">
        <ChartContainer
          config={ChartConfig}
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
        <div className="flex w-full flex-1 flex-col gap-4 text-sm">
          {issueTypes.map((item, index) => (
            <div key={item.id} className="flex flex-col justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{ backgroundColor: colors[index] }}
                />
                <span className="font-semibold text-ui-grey-text">
                  {item.id}
                </span>
              </div>
              <span className="text-xs text-ui-grey-text">
                {item.count} issues
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
