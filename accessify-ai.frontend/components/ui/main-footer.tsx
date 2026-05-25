import Link from "next/link";

export default function MainFooter() {
    return (
      <footer className="flex h-16 w-full flex-col items-center justify-between bg-brand-kermit-green px-6 text-message-info sm:flex-row sm:px-18">
        <div className="mt-2 flex gap-6 font-bold underline sm:mt-0 sm:gap-12 sm:font-normal sm:no-underline">
          <Link className="md:text-xl" href="/about">
            About Accessify
          </Link>
          <Link className="md:text-xl" href="/wcag">
            What is WCAG?
          </Link>
        </div>
        <div className="mb-2 sm:mb-0">
          <p className="md:text-xl">Accessify &copy; 2026</p>
        </div>
      </footer>
    )   
}