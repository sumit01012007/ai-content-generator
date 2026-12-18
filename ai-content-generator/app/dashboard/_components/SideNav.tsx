import Image from "next/image";
import Link from "next/link";
import { SignOutButton } from "@clerk/nextjs";
import { FileClock, Home, LogOut, Settings, WalletCards } from "lucide-react";

const menuItems = [
  { name: "Home", icon: Home, path: "/dashboard" },
  { name: "History", icon: FileClock, path: "/dashboard/history" },
  { name: "Billing", icon: WalletCards, path: "/dashboard/billing" },
  { name: "Settings", icon: Settings, path: "/dashboard/settings" },
];

export default function SideNav({ mobile = false }: { mobile?: boolean }) {
  if (mobile) {
    return (
      <nav aria-label="Dashboard navigation" className="flex gap-2 overflow-x-auto border-b border-white/10 bg-black/40 px-4 py-3 md:hidden">
        {menuItems.map(({ name, icon: Icon, path }) => (
          <Link key={path} href={path} className="inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/10 hover:text-white">
            <Icon className="h-4 w-4" /> {name}
          </Link>
        ))}
        <SignOutButton>
          <button type="button" className="inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/10 hover:text-white">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </SignOutButton>
      </nav>
    );
  }

  return (
    <div className="flex h-full w-64 flex-col border-r border-white/10 bg-black/50 px-4 py-5 backdrop-blur-xl">
      <Link href="/dashboard" aria-label="AI Content Generator home" className="flex h-20 items-center px-2">
        <Image src="/logo.svg" alt="AI Content Generator" width={140} height={60} priority />
      </Link>
      <hr className="my-5 border-white/10" />
      <nav aria-label="Dashboard navigation" className="space-y-1">
        {menuItems.map(({ name, icon: Icon, path }) => (
          <Link key={path} href={path} className="flex items-center gap-3 rounded-xl px-3 py-3 text-slate-300 transition hover:bg-violet-500/15 hover:text-white">
            <Icon className="h-5 w-5" />
            <span className="font-medium">{name}</span>
          </Link>
        ))}
      </nav>
      <div className="mt-auto border-t border-white/10 pt-3">
        <SignOutButton>
          <button type="button" className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-slate-300 transition hover:bg-violet-500/15 hover:text-white">
            <LogOut className="h-5 w-5" />
            <span className="font-medium">Sign out</span>
          </button>
        </SignOutButton>
      </div>
    </div>
  );
}
