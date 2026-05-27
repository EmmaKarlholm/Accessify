"use client"

import { getSeverityClass } from "@/lib/utils"
import { ScanUserResponseDto } from "@/lib/api/generated/models"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, ExternalLink, Link2, Tag } from "lucide-react"
import {
  IssueDescriptionDisplay,
  ContentEntry,
} from "@/components/ui/issue-description-display"
import issueReferences from "@/lib/axe-core-issue-references.json"

type AxeResult = NonNullable<ScanUserResponseDto["axeResults"]>[number]
type AxeViolation = NonNullable<AxeResult["violations"]>[number]

interface SingularIssuePageProps {
  violation: AxeViolation
  pageUrl: string
  onBack: () => void
  onNext: () => void
  onPrev: () => void
  hasPrev: boolean
  hasNext: boolean
}

export function SingularIssuePageView({
  violation,
  pageUrl,
  onBack,
  onNext,
  onPrev,
  hasPrev,
  hasNext,
}: SingularIssuePageProps) {
  const issueReference = issueReferences.find(
    r => r.axeCoreRuleID === violation.id
  )

  return (
    <div className="animate-in duration-500 fade-in slide-in-from-bottom-4">
      {/* -= Navigation =- */}
      <div className="mb-6 flex items-center justify-between">
        <Button
          onClick={onBack}
          className="rounded-full bg-ui-moss-green hover:bg-btn-primary-hover active:bg-btn-primary-pressed"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Issues by Page
        </Button>

        <div className="flex gap-2">
          <Button
            variant="outline"
            className="rounded-full border-brand-accent bg-brand-primary hover:bg-btn-secondary-hover active:bg-btn-secondary-pressed"
            onClick={onPrev}
            disabled={!hasPrev}
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Previous Issue
          </Button>
          <Button
            variant="outline"
            className="rounded-full border-brand-accent bg-brand-primary hover:bg-btn-secondary-hover active:bg-btn-secondary-pressed"
            onClick={onNext}
            disabled={!hasNext}
          >
            Next Issue <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {/* -= Header =- */}
        <div className="flex items-start justify-between rounded-2xl bg-ui-soft-reed p-6 text-text-black">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold capitalize">
              {issueReference?.headline ||
                violation.help ||
                "Accessibility Issue"}
            </h2>
            <div className="flex flex-col space-y-3">
              <div className="flex items-center">
                <Tag className="mr-2 h-4 w-4" />
                <span className="text-text-grey capitalize">
                  {issueReference?.category || violation.id}
                </span>
              </div>
              <div className="flex items-start text-text-grey">
                <Link2 className="mt-1 mr-2 h-4 w-4 shrink-0" />
                <span className="break-all">{pageUrl}</span>
              </div>
            </div>
          </div>
          <div className={`${getSeverityClass(violation.impact)}`}>
            {violation.impact}
          </div>
        </div>

        {/* -= Issue Description =- */}
        <div className="space-y-4 rounded-2xl bg-ui-soft-reed p-6 text-text-grey">
          <h3 className="text-xl font-bold text-text-black">
            Issue Description
          </h3>
          {issueReference?.ourDescription ? (
            <IssueDescriptionDisplay
              entries={issueReference.ourDescription as ContentEntry[]}
            />
          ) : (
            <p className="leading-relaxed">{violation.description}</p>
          )}
          {violation.helpUrl && (
            <div className="flex justify-end">
              <a
                href={violation.helpUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="rounded-full bg-ui-moss-green hover:bg-btn-primary-hover active:bg-btn-primary-pressed">
                  Read More <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </div>
          )}
        </div>

        {/* -= How to Fix =- */}
        <div className="space-y-4 rounded-2xl bg-ui-soft-reed p-6 text-text-grey">
          <h3 className="text-xl font-bold text-text-black">How to Fix It</h3>
          {issueReference?.howToFix ? (
            <IssueDescriptionDisplay
              entries={issueReference.howToFix as ContentEntry[]}
            />
          ) : (
            <p className="italic">
              No further fix information available for this issue.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
