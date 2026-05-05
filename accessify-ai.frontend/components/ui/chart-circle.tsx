"use client"

import { RadialBarChart, RadialBar, PolarAngleAxis } from "recharts"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"

type ChartCircleProps = {
  percent: number
  size: "small" | "large"
  className?: string
}

const setColour = (value: number) => {
  if (value >= 95) {
    return "rgb(86, 165, 89)"
  }
  if (value >= 80) {
    return "rgb(167, 228, 12)"
  }
  if (value >= 65) {
    return "rgb(228, 203, 12)"
  }
  if (value >= 50) {
    return "rgb(230, 116, 39)"
  }
  return "rgb(154, 45, 45)"
}

const sizeConfig = {
  small: {
    thickness: 80,
    containerSize: "h-20 w-20",
    textSize: "text-sm",
  },
  large: {
    thickness: 160,
    containerSize: "h-40 w-40",
    textSize: "text-2xl",
  },
}

export function ChartCircle({ percent, size, className }: ChartCircleProps) {
  const data = [{ value: percent }]
  const color = setColour(percent)
  const { thickness, containerSize, textSize } = sizeConfig[size]

  const foregroundColour = {
    percent: { color },
  } satisfies ChartConfig

  const backgroundColour = {
    bg: { color: "rgb(229, 231, 235)" },
  } satisfies ChartConfig

  return (
    <div className={`flex flex-col items-center gap-1 ${className}`}>
      <div className={`relative ${containerSize}`}>
        {/* -= Background ring =- */}
        <ChartContainer
          config={backgroundColour}
          className={`absolute inset-0 ${containerSize}`}
        >
          <RadialBarChart
            width={thickness}
            height={thickness}
            data={[{ value: 100 }]}
            startAngle={90}
            endAngle={-270}
            innerRadius="65%"
            outerRadius="90%"
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
          >
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
            <RadialBar
              dataKey="value"
              cornerRadius={4}
              fill="var(--color-bg)"
              isAnimationActive={false}
            />
          </RadialBarChart>
        </ChartContainer>

        {/* -= Foreground ring =- */}
        <ChartContainer
          config={foregroundColour}
          className={`absolute inset-0 ${containerSize}`}
        >
          <RadialBarChart
            width={thickness}
            height={thickness}
            data={data}
            startAngle={90}
            endAngle={90 - (percent / 100) * 360}
            innerRadius="70%"
            outerRadius="100%"
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
          >
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
            <RadialBar
              dataKey="value"
              cornerRadius={4}
              fill="var(--color-percent)"
              isAnimationActive={false}
            />
          </RadialBarChart>
        </ChartContainer>

        <span className={`absolute inset-0 flex items-center justify-center font-bold ${textSize}`}>
          {percent}
        </span>
      </div>

      <span className="text-xs text-muted-foreground">Score</span>
    </div>
  )
}
