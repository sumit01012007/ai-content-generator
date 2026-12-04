import Link from "next/link";
import { ArrowRight, CreditCard, ShieldCheck } from "lucide-react";

export default function BillingPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet-300">Plan and payments</p>
        <h1 className="mt-2 text-3xl font-bold text-white">Billing</h1>
        <p className="mt-2 text-slate-400">Subscription management for your AI Content Generator workspace.</p>
      </div>

      <section className="rounded-3xl border border-white/10 bg-white/5 p-7 sm:p-9">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-300">
          <CreditCard className="h-7 w-7" />
        </div>
        <h2 className="mt-6 text-2xl font-semibold text-white">Payments are not connected yet</h2>
        <p className="mt-3 max-w-2xl leading-7 text-slate-400">
          This project does not have a payment provider or subscription records configured, so it cannot start a paid plan, charge a card, or show invoices. No subscription is being managed from this page.
        </p>
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-400/15 bg-emerald-400/5 p-4 text-sm text-emerald-200">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
          <p>There is no checkout or payment action on this page. Connect a billing provider and configure its server-side credentials before offering subscriptions.</p>
        </div>
        <Link href="/dashboard" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-medium text-white hover:bg-violet-500">
          Back to templates <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
