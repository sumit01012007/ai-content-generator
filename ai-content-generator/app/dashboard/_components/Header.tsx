import Link from "next/link";
import { Sparkles } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0a0a0f]/90 backdrop-blur-xl">
      <div className="flex min-h-16 items-center justify-between gap-4 px-5 py-3 sm:px-6">
        <Link href="/dashboard" className="font-semibold tracking-wide text-white md:hidden">
          AI Content Studio
        </Link>
        <div className="hidden text-sm text-slate-400 md:block">AI Content Studio <span className="mx-2 text-slate-600">/</span> Workspace</div>
        <div className="ml-auto inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-2 text-xs font-medium text-violet-200">
          <Sparkles className="h-4 w-4" /> Create with AI
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
