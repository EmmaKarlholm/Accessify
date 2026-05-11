import Link from "next/link";
import { Button } from "./button";
import { Accessibility, Scale } from "lucide-react";

export function LearnAboutRegulationsCard() {
    return (
        <div className="space-y-6 rounded-3xl bg-[#F3F6F3] p-6 shadow-sm">
          <h2 className="text-xl font-bold">Learn about regulations</h2>
          <div className="flex flex-col items-start gap-3">
            {/* Hiding this since it wont be used as of now
            <Button
              variant="secondary"
              className="w-64 justify-between rounded-full bg-[#C1D7C1] text-green-900 hover:bg-[#A9CBA9]"
            >
              Estimate Potential Fines <Link2 className="h-4 w-4" />
            </Button>     
            */}
            <Link href={"/wcag"}>
              <Button
                variant="secondary"
                className="w-64 justify-between rounded-full bg-[#C1D7C1] text-green-900 hover:bg-[#A9CBA9]"
              >
                Why WCAG Matters <Accessibility className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="flex items-center gap-4 pt-3">
            <Scale className="h-10 w-10 shrink-0 text-slate-800" />
            <p className="max-w-200 text-sm leading-snug text-slate-600">
              Understanding and adhering to accessibility regulations is not
              just legal; it is smart business.
            </p>
          </div>
        </div>
    )
}