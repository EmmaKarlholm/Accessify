import Link from "next/link";
import { Button } from "./button";
import { Accessibility, Scale } from "lucide-react";

export function LearnAboutRegulationsCard() {
    return (
      <div className="space-y-6 bg-ui-soft-reed p-6 shadow-sm">
        <h2 className="text-xl font-bold">Learn about regulations</h2>
        <div className="flex flex-col items-start gap-3">
          <Link href={"/wcag"}>
            <Button
              variant="secondary"
              className="w-64 justify-between rounded-full border-brand-accent bg-brand-primary text-brand-accent hover:to-btn-primary-hover"
            >
              Why WCAG Matters <Accessibility className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="flex items-center gap-4 pt-3">
          <Scale className="h-10 w-10 shrink-0 text-slate-800" />
          <p className="max-w-200 text-sm leading-snug text-slate-600">
            Understanding and adhering to accessibility regulations is not just
            legal; it is smart business.
          </p>
        </div>
      </div>
    )
}