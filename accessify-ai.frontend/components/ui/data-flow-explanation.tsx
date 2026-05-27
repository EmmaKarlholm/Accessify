import React from "react"
import {
  Link,
  FileSearch2,
  BadgeCheck,
  LucideIcon,
  PencilRuler,
} from "lucide-react"

interface StepCardProps {
  icon: LucideIcon
  title: string
  description: React.ReactNode
}

function StepCard({ icon: Icon, title, description }: StepCardProps) {
  return (
    <div className="flex flex-col items-center rounded-3xl bg-brand-primary px-2 py-2 text-center shadow-sm md:py-4">
      <Icon className="mb-1 h-5 w-5 md:h-6 md:w-6" strokeWidth={1.5} />
      <h3 className="mb-1 text-sm font-bold md:text-lg">{title}</h3>
      <p className="text-xs font-normal text-muted-foreground md:text-sm">
        {description}
      </p>
    </div>
  )
}

const stepsData: StepCardProps[] = [
  {
    icon: Link,
    title: "1. Paste your URL",
    description: "Type in your website address. Any e-commerce site works.",
  },
  {
    icon: FileSearch2,
    title: "2. We scan it",
    description:
      "Our engine crawls every page, checking against EU WCAG 2.1 rules. You will get an overview of the result.",
  },
  {
    icon: PencilRuler,
    title: "3. Review and fix",
    description: (
      <>
        Review each accessibility issue in the sidebar{" "}
        <strong>&ldquo;Issue Review&rdquo;</strong> and follow the suggested fix
        instructions.
      </>
    ),
  },
  {
    icon: BadgeCheck,
    title: "4. Stay compliant",
    description: "Avoid EU fines. Help every customer shop with ease.",
  },
]

export default function DataFlowExplanation() {
  return (
    <div className="mx-auto mt-4 w-full max-w-216 md:mt-10">
      <h2 className="text-dark mb-3 text-center text-[21px] font-bold md:mb-4 md:text-2xl">
        How it works
      </h2>
      <div className="grid auto-rows-[129px] grid-cols-[repeat(2,180px)] justify-center gap-1 md:auto-rows-[204px] md:grid-cols-[repeat(4,192px)] md:gap-8">
        {stepsData.map((step, index) => (
          <StepCard
            key={index}
            icon={step.icon}
            title={step.title}
            description={step.description}
          />
        ))}
      </div>
    </div>
  )
}
