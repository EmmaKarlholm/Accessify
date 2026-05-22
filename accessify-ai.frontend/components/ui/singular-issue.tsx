"use client"

import { AggregatedViolation } from "@/app/accessibility-dashboard/[siteId]/issue-review/columns"
import { getSeverityClass } from "@/lib/utils"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, ExternalLink, Link2, Tag } from "lucide-react"
import {
  IssueDescriptionDisplay,
  ContentEntry,
} from "@/components/ui/issue-description-display"
import issueReferences from "@/lib/axe-core-issue-references.json"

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
  const issueReference = issueReferences.find(r => r.axeCoreRuleID === issue.id)
  const maxUrlsBeforeCollapse = 3

  return (
    <div className="animate-in duration-500 fade-in slide-in-from-bottom-4">
      {/* -= Navigation =- */}
      <div className="mb-6 flex items-center justify-between">
        <Button
          onClick={onBack}
          className="rounded-full bg-ui-moss-green hover:bg-btn-primary-hover active:bg-btn-primary-pressed"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> All Issues
        </Button>

        <div className="flex gap-2">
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

      <div className="space-y-8 rounded-3xl bg-ui-soft-reed p-8 shadow-sm">
        {/* -= Header =- */}
        <div className="flex items-start justify-between border-b border-gray-200 pb-6">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 capitalize">
              {issueReference?.headline || issue.help || "Accessibility Issue"}
            </h2>
            <div className="flex flex-col space-y-3 text-gray-600">
              <div className="flex items-center">
                <Tag className="mr-2 h-4 w-4" />
                <span className="capitalize">
                  {issueReference?.category || issue.id}
                </span>
              </div>
              <div className="w-full space-y-2 overflow-y-auto pr-4">
                {affectedUrls.slice(0, maxUrlsBeforeCollapse).map((url, i) => (
                  <div key={i} className="flex items-start">
                    <Link2 className="mt-1 mr-2 h-4 w-4 shrink-0 text-text-grey" />
                    <span className="break-all">{url}</span>
                  </div>
                ))}
              </div>
              {affectedUrls.length > maxUrlsBeforeCollapse && (
                <Accordion type="single" collapsible>
                  <AccordionItem value="urls" className="border-none">
                    <AccordionTrigger className="py-1 text-sm text-gray-600 hover:no-underline">
                      Found on {affectedUrls.length - maxUrlsBeforeCollapse}{" "}
                      more pages
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="w-full space-y-2 overflow-y-auto pr-4">
                        {affectedUrls
                          .slice(maxUrlsBeforeCollapse)
                          .map((url, i) => (
                            <div key={i} className="flex items-start">
                              <Link2 className="mt-1 mr-2 h-4 w-4 shrink-0 text-text-grey" />
                              <span className="break-all">{url}</span>
                            </div>
                          ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              )}
            </div>
          </div>
        </div>
        <div className={`${getSeverityClass(issue.impact)}`}>
          {issue.impact}
        </div>
      </div>

      {/* -= Issue Description =- */}
      <div className="space-y-4 border-b border-gray-200 pb-6">
        <h3 className="text-xl font-bold text-gray-900">Issue Description</h3>
        {issueReference?.ourDescription ? (
          <IssueDescriptionDisplay
            entries={issueReference.ourDescription as ContentEntry[]}
          />
        ) : (
          <p className="leading-relaxed text-gray-700">{issue.description}</p>
        )}
        {issue.helpUrl && (
          <div className="flex justify-end">
            <a href={issue.helpUrl} target="_blank" rel="noopener noreferrer">
              <Button className="rounded-full bg-ui-moss-green hover:bg-btn-primary-hover active:bg-btn-primary-pressed">
                Read More <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </a>
          </div>
        )}
      </div>

      {/* -= How to Fix =- */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-gray-900">How to Fix It</h3>
        {issueReference?.howToFix ? (
          <IssueDescriptionDisplay
            entries={issueReference.howToFix as ContentEntry[]}
          />
        ) : (
          <p className="text-gray-600 italic">
            No further fix information available for this issue.
          </p>
        )}
      </div>
    </div>
  )
}
