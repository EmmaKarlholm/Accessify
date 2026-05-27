import Image from "next/image"
import Link from "next/link"
import { Button } from "./button"
import { PersonStanding } from "lucide-react"

export function LearnAboutRegulationsCard() {
  return (
    <div className="space-y-6 rounded-2xl bg-transparent p-6 md:rounded-none md:bg-ui-soft-reed">
      <h2 className="text-[21px] font-bold md:text-2xl">
        Learn about regulations
      </h2>
      <div className="flex flex-row items-center gap-4 md:flex-col md:items-start">
        <Link href={"/wcag"}>
          <Button
            variant="secondary"
            className="hover:bg-primary-hover rounded-full bg-ui-moss-green px-6 text-text-dark active:bg-btn-primary-pressed md:border-brand-accent md:bg-brand-primary md:text-brand-accent md:hover:to-btn-secondary-hover md:active:bg-btn-secondary-pressed"
          >
            Why WCAG Matters <PersonStanding className="h-4 w-4" />
          </Button>
        </Link>
        <div className="md:self-end">
          <Image
            src="/images/learnaboutregulations_icon.svg"
            alt="document icon"
            width={124}
            height={124}
            className="w-16.25 md:w-31 block dark:hidden"
          />
          <Image
            src="/images/learnaboutregulations_icon_dark.svg"
            alt="document icon"
            width={124}
            height={124}
            className="w-16.25 md:w-31 hidden dark:block"
          />
        </div>
      </div>
    </div>
  )
}
