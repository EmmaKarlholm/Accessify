"use client"

import { Link, PencilRuler, FileSearch2, BadgeCheck, LucideIcon } from "lucide-react"

interface StepProps {
  icon: LucideIcon
  title: string
}

function Step({ icon: Icon, title }: StepProps) {
    return (
        <div className="bg-brand-primary md:bg-transparent rounded-2xl flex flex-row md:flex-col md:items-center gap-2 py-2 px-2">
            <Icon className="h-5 w-5 md:h-6 md:w-6" strokeWidth={2} />
            <h3 className="text-sm font-normal md:font-bold md:text-lg">{title}</h3>
        </div>
    )
}

const stepData: StepProps[] = [
    {
        icon: Link,
        title: "1. Add your URL"
    },
    {
        icon: FileSearch2,
        title: "2. We scan it"
    },
    {
        icon: PencilRuler,
        title: "3. Get the fixes"
    },
    {
        icon: BadgeCheck,
        title: "4. Stay compliant"
    },
]

export function DataFlowCard() {
    return (
        <div className="md:bg-brand-primary rounded-2xl mb-4 mt-6 md:mt-0 md:py-4 md:px-4">
            <div className="md:bg-transparent grid grid-cols-2 md:grid-cols-4 text-center gap-4">
                {stepData.map((step, index) => (
                    <Step
                        key={index}
                        icon={step.icon}
                        title={step.title}
                    />
                ))}
            </div>
        </div>
    )
}