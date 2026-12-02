import MissedCallCalculator from "@/components/MissedCallCalculator";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export const metadata = {
  title: "Missed-Call Calculator | Stack Consulting AI",
  description:
    "Enter how many calls a week go to voicemail and what a normal job is worth. See what missed calls cost your shop each week, month and year. Free, no signup.",
  alternates: { canonical: "/tools/missed-call-calculator" },
};

export default function MissedCallCalculatorPage() {
  return (
    <main className="min-h-screen">
      <div className="border-b border-border bg-card/50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-foreground transition-colors" aria-label="Home">
                <Home className="w-4 h-4" />
              </Link>
              <span>/</span>
              <Link href="/tools" className="hover:text-foreground transition-colors">
                Tools
              </Link>
              <span>/</span>
              <span className="text-foreground">Missed-Call Calculator</span>
            </div>

            <Link
              href="/tools"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              All Tools
            </Link>
          </div>
        </div>
      </div>

      <MissedCallCalculator />
    </main>
  );
}
