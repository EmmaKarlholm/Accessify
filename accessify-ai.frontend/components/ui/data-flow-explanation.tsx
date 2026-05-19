import React from "react"
import {
  Link2,
  FileSearch,
  // Wrench,
  ShieldCheck,
  LucideIcon,
} from "lucide-react"

interface StepCardProps {
  icon: LucideIcon
  title: string
  description: React.ReactNode
}

function /* are you stuck, */ StepCard /*?*/({
  icon: Icon,
  title,
  description,
}: StepCardProps) {
  return (
    <div className="flex flex-col items-center rounded-3xl bg-brand-primary p-8 text-center shadow-sm">
      <Icon className="mb-4 h-8 w-8 text-text-dark" strokeWidth={1.5} />
      <h3 className="mb-3 text-xl font-bold text-text-dark">{title}</h3>
      <p className="leading-relaxed text-text-grey">{description}</p>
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
      "Our engines crawl and scan every page, checking against EU WCAG 2.1 rules, delivering you each existing violation with understandable description",
  },
  // This module is commented out due to us not having implemented AI fixes yet.
  // However, I still designed it due to it being in FIGMA design.
  //
  //   {
  // //     icon: Wrench,
  // //     title: "3. Get the fixes",
  // //     description: (
  // //       <>
  // //         Go to <span className="font-semibold">Issue Review</span>. Read and
  // //         review each issue, then <span className="font-semibold">generate</span>{" "}
  // //         fixes! You receive ready-to-paste corrected code.
  // //       </>
  // //     ),
  // //   },
  {
    icon: ShieldCheck,
    title: "3. Stay compliant",
    description: "Avoid EU fines. Help every customer shop with ease.",
  },
]

export default function DataFlowExplanation() {
  return (
    <div className="mx-auto w-full max-w-5xl">
      <h2 className="mb-10 text-center text-4xl font-extrabold text-text-dark">
        How it works
      </h2>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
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
