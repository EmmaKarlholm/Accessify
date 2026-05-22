import React from "react"
import { Link2, FileSearch, ShieldCheck, LucideIcon } from "lucide-react"

interface StepCardProps {
  icon: LucideIcon
  title: string
  description: React.ReactNode
}

function StepCard({ icon: Icon, title, description }: StepCardProps) {
  return (
    <div className="flex h-full flex-col items-center text-center md:rounded-3xl md:bg-brand-primary md:p-8 md:shadow-sm">
      <Icon className="mb-2 h-6 w-6 md:mb-4 md:h-8 md:w-8" strokeWidth={1.5} />
      <h3 className="mb-2 text-sm font-bold md:mb-3 md:text-xl">{title}</h3>
      <p className="text-xs leading-relaxed text-muted-foreground md:text-base">
        {description}
      </p>
    </div>
  )
}

const stepsData: StepCardProps[] = [
  {
    icon: Link2,
    title: "1. Paste your URL",
    description:
      "Drop in your website home address. Any e-commerce site works.",
  },
  {
    icon: FileSearch,
    title: "2. We scan it",
    description:
      "Our engines crawl and scan every page, checking against EU WCAG 2.1 rules.",
  },
  {
    icon: ShieldCheck,
    title: "3. Stay compliant",
    description: "Avoid EU fines. Help every customer shop with ease.",
  },
]

export default function DataFlowExplanation() {
  return (
    <div className="mx-auto w-full max-w-3xl max-md:rounded-3xl max-md:bg-brand-primary max-md:px-4 max-md:py-8 max-md:shadow-sm">
      <h2 className="mb-6 text-center text-2xl font-extrabold md:mb-10 md:text-4xl">
        How it works
      </h2>
      <div className="grid grid-cols-3 gap-3 md:gap-8">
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
