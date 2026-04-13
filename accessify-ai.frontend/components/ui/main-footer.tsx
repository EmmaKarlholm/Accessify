import Link from "next/link";

export default function MainFooter() {
    return (
        <footer className="h-18 w-full flex items-center justify-between px-18 [background:#96BA85]">
            <div className="flex gap-12">
                <Link className="text-lg md:text-xl text-[#333333] font-medium"
                    href={""}>
                    About Accessify
                </Link>
                <Link className="text-lg md:text-xl text-[#333333] font-medium"
                    href={""}>
                    What is WCAG?
                </Link>
            </div>
            <p className="text-lg md:text-xl text-[#333333] font-medium">Accessify &copy; 2026</p>
        </footer>
    );   
}