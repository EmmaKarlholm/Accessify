import Link from "next/link";

export default function MainFooter() {
    return (
      <footer className="flex h-18 w-full items-center justify-between px-18 [background:#96BA85]">
        <div className="flex gap-12">
          <Link
            className="text-lg font-medium text-[#333333] md:text-xl"
            href={""}
          >
            About Accessify
          </Link>{" "}
          {/*TODO: Add relevant links in footer*/}
          <Link
            className="text-lg font-medium text-[#333333] md:text-xl"
            href={""}
          >
            What is WCAG?
          </Link>{" "}
          {/*TODO: Add relevant links in footer*/}
        </div>
        <p className="text-lg font-medium text-[#333333] md:text-xl">
          Accessify &copy; 2026
        </p>
      </footer>
    )   
}