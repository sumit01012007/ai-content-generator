"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Clipboard, Clock3, Trash2 } from "lucide-react";
import {
  clearGenerationHistory,
  getGenerationHistory,
  removeGeneration,
  type GenerationRecord,
} from "@/lib/dashboard-storage";

export default function HistoryPage() {
  const [history, setHistory] = useState<GenerationRecord[]>([]);

  useEffect(() => setHistory(getGenerationHistory()), []);

  const deleteEntry = (id: string) => {
    removeGeneration(id);
    setHistory(getGenerationHistory());
  };

  const deleteAll = () => {
    if (!window.confirm("Delete all saved generations from this browser?")) return;
    clearGenerationHistory();
    setHistory([]);
  };

  const copyContent = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content);
    } catch {
      window.alert("Clipboard access is unavailable in this browser.");
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet-300">Your workspace</p>
          <h1 className="mt-2 text-3xl font-bold text-white">Generation history</h1>
          <p className="mt-2 text-slate-400">Your 50 most recent saved generations, stored in this browser.</p>
        </div>
        {history.length > 0 && (
          <button onClick={deleteAll} className="inline-flex items-center gap-2 rounded-xl border border-red-400/20 px-4 py-2 text-sm text-red-300 transition hover:bg-red-400/10">
            <Trash2 className="h-4 w-4" /> Clear history
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
          <Clock3 className="mx-auto h-10 w-10 text-violet-300" />
          <h2 className="mt-4 text-xl font-semibold text-white">Nothing saved yet</h2>
          <p className="mt-2 text-slate-400">Generated content will appear here when Save generation history is enabled in Settings.</p>
          <Link href="/dashboard" className="mt-6 inline-flex rounded-xl bg-violet-600 px-5 py-3 font-medium text-white hover:bg-violet-500">Browse templates</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {history.map((entry) => (
            <article key={entry.id} className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-white">{entry.templateName}</h2>
                  <p className="mt-1 text-sm text-slate-400">{new Date(entry.createdAt).toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => void copyContent(entry.content)} className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-200 hover:bg-white/10" aria-label="Copy generated content">
                    <Clipboard className="h-4 w-4" /> <span className="hidden sm:inline">Copy</span>
                  </button>
                  <Link href={`/dashboard/content/${entry.templateSlug}`} className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-200 hover:bg-white/10">
                    Generate again <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <button onClick={() => deleteEntry(entry.id)} className="rounded-lg border border-red-400/20 p-2 text-red-300 hover:bg-red-400/10" aria-label="Delete generation">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              {entry.inputSummary.length > 0 && (
                <details className="mt-4">
                  <summary className="cursor-pointer text-sm text-violet-300">Show prompt inputs</summary>
                  <ul className="mt-2 space-y-1 text-sm text-slate-400">
                    {entry.inputSummary.map((item, index) => <li key={`${entry.id}-${index}`}>{item}</li>)}
                  </ul>
                </details>
              )}
              <details className="mt-4 border-t border-white/10 pt-4">
                <summary className="cursor-pointer text-sm font-medium text-slate-200">View generated content</summary>
                <pre className="mt-3 max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-xl bg-black/30 p-4 text-sm leading-6 text-slate-300">{entry.content}</pre>
              </details>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
