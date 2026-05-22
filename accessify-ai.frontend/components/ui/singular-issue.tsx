"use client"

import { AggregatedViolation } from "@/app/accessibility-dashboard/[siteId]/issue-review/columns"
import { getSeverityClass } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, MapPin, Tag } from "lucide-react"

interface SingularIssueProps {
  issue: AggregatedViolation
  affectedUrls: string[]
  onBack: () => void
  onNext: () => void
  onPrev: () => void
  hasPrev: boolean
  hasNext: boolean
}

export function SingularIssueView({
  issue,
  affectedUrls,
  onBack,
  onNext,
  onPrev,
  hasPrev,
  hasNext,
}: SingularIssueProps) {
  return (
    <div className="w-full animate-in duration-500 fade-in slide-in-from-bottom-4">
      <Button
        variant="outline"
        onClick={onBack}
        className="mb-6 rounded-full border-brand-accent bg-brand-primary hover:bg-btn-secondary-hover active:bg-btn-secondary-pressed"
      >
        <ArrowLeft className="mr-2 h-4 w-4" /> All Issues
      </Button>

      <div className="space-y-8 rounded-3xl bg-ui-soft-reed p-8 shadow-sm">
        <div className="flex items-start justify-between border-b border-gray-200 pb-6">
          <div className="space-y-4">
            <h2 className="text-xl font-bold capitalize">
              {issue.help || "Accessibility Issue"}
            </h2>
            <div className="flex flex-col space-y-3">
              <div className="flex items-center text-muted-foreground">
                <Tag className="mr-2 h-4 w-4" />
                <span className="capitalize">{issue.id}</span>
              </div>
              <div className="max-h-32 space-y-2 overflow-y-auto pr-4 text-muted-foreground">
                {affectedUrls.map((url, i) => (
                  <div key={i} className="flex items-start">
                    <MapPin className="mt-1 mr-2 h-4 w-4 shrink-0" />
                    <span className="break-all">{url}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className={`${getSeverityClass(issue.impact)}`}>
            {issue.impact}
          </div>
        </div>
        <div className="space-y-4 border-b border-gray-200 pb-6">
          <h3 className="text-xl font-bold">WCAG Explanation</h3>
          <p className="leading-relaxed text-muted-foreground">
            {issue.description}
          </p>
        </div>
        <div className="rounded-2xl border-2 border-dashed border-ui-frog-green p-8 text-center">
          <h3 className="mb-2 text-xl font-bold text-foreground">
            Generate Fix
          </h3>
          <p className="text-muted-foreground italic">
            AI remediation suggestions are coming soon...
          </p>
        </div>
        <div className="flex items-center justify-between pt-4">
          <Button
            variant="outline"
            className="rounded-full border-brand-accent bg-brand-primary px-4 hover:bg-btn-secondary-hover active:bg-btn-secondary-pressed"
            onClick={onPrev}
            disabled={!hasPrev}
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Previous Issue
          </Button>
          <Button
            variant="outline"
            className="rounded-full border-brand-accent bg-brand-primary px-4 hover:bg-btn-secondary-hover active:bg-btn-secondary-pressed"
            onClick={onNext}
            disabled={!hasNext}
          >
            Next Issue <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
