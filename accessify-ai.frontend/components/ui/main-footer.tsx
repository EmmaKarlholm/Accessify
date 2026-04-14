import Link from "next/link";

export default function MainFooter() {
    return (
      <footer className="flex h-18 w-full flex-col items-center justify-between px-6 [background:#96BA85] sm:flex-row sm:px-18">
        <div className="mt-2 flex gap-6 font-bold underline sm:mt-0 sm:gap-12 sm:font-normal sm:no-underline">
          <Link className="md:text-xl" href={""}>
            About Accessify
          </Link>{" "}
          {/*TODO: Add relevant links in footer*/}
          <Link className="md:text-xl" href={""}>
            What is WCAG?
          </Link>{" "}
          {/*TODO: Add relevant links in footer*/}
        </div>
        <div className="mb-2 sm:mb-0">
          <p className="md:text-xl">Accessify &copy; 2026</p>
        </div>
      </footer>
    )   
}