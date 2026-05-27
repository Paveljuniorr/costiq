import Link from "next/link";
import { AppSidebar } from "@/components/app/app-sidebar";
import { Button } from "@/components/ui/button";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md lg:hidden">
          <div className="flex items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center gap-2 font-bold text-blue-600">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-xs text-white">
                CQ
              </span>
              CostIQ
            </Link>
            <Button size="sm" asChild>
              <Link href="/app/onboarding">Configurer</Link>
            </Button>
          </div>
        </header>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
