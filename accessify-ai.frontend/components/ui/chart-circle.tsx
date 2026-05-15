"use client"

import { RadialBarChart, RadialBar, PolarAngleAxis } from "recharts"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"
import { cn } from "@/lib/utils"

type ChartCircleProps = {
  percent: number
  size: "small" | "large"
  displayLabel?: boolean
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
    canvasSize: 80,
    containerSize: "h-20 w-20",
    textSize: "text-sm",
    backgroundInnerRadius: "65%",
    backgroundOuterRadius: "90%",
    foregroundInnerRadius: "70%",
    foregroundOuterRadius: "100%",
  },
  large: {
    canvasSize: 144,
    containerSize: "h-36 w-36",
    textSize: "text-2xl",
    backgroundInnerRadius: "80%",
    backgroundOuterRadius: "100%",
    foregroundInnerRadius: "70%",
    foregroundOuterRadius: "100%",
  },
}

export function ChartCircle({
  percent,
  size,
  displayLabel = false,
  className,
}: ChartCircleProps) {
  const data = [{ value: percent }]
  const color = setColour(percent)
  const {
    canvasSize,
    containerSize,
    textSize,
    backgroundInnerRadius,
    backgroundOuterRadius,
    foregroundInnerRadius,
    foregroundOuterRadius,
  } = sizeConfig[size]

  const foregroundColour = {
    percent: { color },
  } satisfies ChartConfig

  const backgroundColour = {
    bg: { color: "rgb(229, 231, 235)" },
  } satisfies ChartConfig

  return (
    <div className={cn("flex flex-col items-center gap-1", className)}>
      <div className={cn("relative", containerSize)}>
        {/* -= Background ring =- */}
        <ChartContainer
          config={backgroundColour}
          className={cn("absolute inset-0", containerSize)}
        >
          <RadialBarChart
            width={canvasSize}
            height={canvasSize}
            data={[{ value: 100 }]}
            startAngle={90}
            endAngle={-270}
            innerRadius={backgroundInnerRadius}
            outerRadius={backgroundOuterRadius}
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
          className={cn("absolute inset-0", containerSize)}
        >
          <RadialBarChart
            width={canvasSize}
            height={canvasSize}
            data={data}
            startAngle={90}
            endAngle={90 - (percent / 100) * 360}
            innerRadius={foregroundInnerRadius}
            outerRadius={foregroundOuterRadius}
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

        {/* -= Percentage / Score Label =- */}
        <span
          className={cn("absolute inset-0 flex items-center justify-center font-bold", textSize)}
        >
          {percent}
          {size === "large" ? "%" : ""}
        </span>
      </div>

      {displayLabel ? (
        <span className="text-xs text-muted-foreground">Score</span>
      ) : null}
    </div>
  )
}
