import MainFooter from "@/components/ui/main-footer";
import MainHeader from "@/components/ui/main-header";

export default function Page() {
  return (
    <div className="min-h-svh flex flex-col">
      <MainHeader />
      <div className="flex flex-1 flex-col gap-8 p-10 [background:linear-gradient(90deg,#8BAE6B_2%,#CBFBB5_100%)]">
        <div className="flex flex-1 flex-row items-start justify-center">
          <div className="w-full max-w-6xl h-[640px] rounded-xl bg-slate-50/60 p-10 flex flex-col items-start text-left shadow-sm">
            <p className="text-[#111] text-3xl font-extrabold tracking-tight">
              Accessify: Our mission?
            </p>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base max-w-md">
              Paste your website link below. Accessify scans your website and
              generates the HTML/CSS fixes you need to stay legal and
              accessible.
            </p>

          </div>
        </div>
      </div>
      <MainFooter/>
    </div>
  )
}