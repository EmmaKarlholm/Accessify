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
    return "var(--color-score-sage)"
  }
  if (value >= 75) {
    return "var(--color-score-gold-lichen)"
  }
  return "var(--color-score-lily-bush)"
}

const sizeConfig = {
  small: {
    canvasSize: 80,
    containerSize: "h-35.5 w-35.5",
    textSize: "text-[17px]",
    backgroundInnerRadius: "65%",
    backgroundOuterRadius: "90%",
    foregroundInnerRadius: "65%",
    foregroundOuterRadius: "90%",
  },
  large: {
    canvasSize: 144,
    containerSize: "h-55 w-55",
    textSize: "text-[28px]",
    backgroundInnerRadius: "80%",
    backgroundOuterRadius: "100%",
    foregroundInnerRadius: "75%",
    foregroundOuterRadius: "100%",
  },
}

export function ChartCircle({
  percent,
  size,
  displayLabel = false,
  className,
}: ChartCircleProps) {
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
    bg: { color: "var(--color-score-grey)" },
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
            data={[{ value: 100 }]}
            startAngle={90}
            endAngle={90 - (percent / 100) * 360}
            innerRadius={foregroundInnerRadius}
            outerRadius={foregroundOuterRadius}
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
          >
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
            <RadialBar
              dataKey="value"
              cornerRadius={12}
              fill="var(--color-percent)"
              isAnimationActive={false}
            />
          </RadialBarChart>
        </ChartContainer>

        {/* -= Percentage / Score Label =- */}
        <span
          className={cn(
            "absolute inset-0 flex items-center justify-center font-bold",
            textSize
          )}
        >
          {percent}
          {size === "large" ? (
            "%"
          ) : (
            <>
              /
              <span className="relative translate-y-1 text-muted-foreground">
                100
              </span>
            </>
          )}
        </span>
      </div>

      {displayLabel ? (
        <span className="text-xs text-muted-foreground">Score</span>
      ) : null}
    </div>
  )
}
