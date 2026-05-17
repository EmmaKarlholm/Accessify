import Image from "next/image"
import Link from "next/link"
import { Button } from "./button"
import { Accessibility } from "lucide-react"

export function LearnAboutRegulationsCard() {
  return (
    <div className="space-y-6 bg-ui-soft-reed p-6 shadow-sm">
      <h2 className="text-xl font-bold">Learn about regulations</h2>
      <div className="flex flex-col items-start gap-3">
        <Link href={"/wcag"}>
          <Button
            variant="secondary"
            className="w-64 justify-between rounded-full border-brand-accent bg-brand-primary text-brand-accent hover:to-btn-secondary-hover active:bg-btn-secondary-pressed"
          >
            Why WCAG Matters <Accessibility className="h-4 w-4" />
          </Button>
        </Link>
      </div>
      <div className="flex justify-end pt-4">
        <Image
          src="/images/learnaboutregulations_icon.svg"
          alt="document icon"
          width={124}
          height={124}
        />
      </div>
    </div>
  )
}
