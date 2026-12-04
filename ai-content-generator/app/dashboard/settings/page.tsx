"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Check, RotateCcw, Save } from "lucide-react";
import {
  defaultPreferences,
  getUserPreferences,
  saveUserPreferences,
  type UserPreferences,
  type WritingTone,
} from "@/lib/dashboard-storage";

const fieldClass = "mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-violet-500";

export default function SettingsPage() {
  const [preferences, setPreferences] = useState<UserPreferences>(defaultPreferences);
  const [saved, setSaved] = useState(false);

  useEffect(() => setPreferences(getUserPreferences()), []);

  const update = <K extends keyof UserPreferences>(key: K, value: UserPreferences[K]) => {
    setPreferences((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(saveUserPreferences(preferences));
  };

  const reset = () => {
    setPreferences(defaultPreferences);
    setSaved(saveUserPreferences(defaultPreferences));
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet-300">Personalize</p>
        <h1 className="mt-2 text-3xl font-bold text-white">Settings</h1>
        <p className="mt-2 text-slate-400">Choose defaults for future content generations.</p>
      </div>

      <form onSubmit={submit} className="space-y-6">
        <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-lg font-semibold text-white">Generation preferences</h2>
          <p className="mt-1 text-sm text-slate-400">These preferences are added to your prompt when you generate content.</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-medium text-slate-300">
              Writing tone
              <select className={fieldClass} value={preferences.tone} onChange={(event) => update("tone", event.target.value as WritingTone)}>
                <option value="professional">Professional</option>
                <option value="friendly">Friendly</option>
                <option value="persuasive">Persuasive</option>
                <option value="creative">Creative</option>
              </select>
            </label>
            <label className="text-sm font-medium text-slate-300">
              Output length
              <select className={fieldClass} value={preferences.outputLength} onChange={(event) => update("outputLength", event.target.value as UserPreferences["outputLength"])}>
                <option value="concise">Concise</option>
                <option value="balanced">Balanced</option>
                <option value="detailed">Detailed</option>
              </select>
            </label>
            <label className="text-sm font-medium text-slate-300 sm:col-span-2">
              Output language
              <input className={fieldClass} value={preferences.language} maxLength={40} onChange={(event) => update("language", event.target.value)} placeholder="English" required />
            </label>
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-lg font-semibold text-white">Privacy and history</h2>
          <label className="mt-5 flex cursor-pointer items-start gap-3">
            <input className="mt-1 h-4 w-4 accent-violet-500" type="checkbox" checked={preferences.saveHistory} onChange={(event) => update("saveHistory", event.target.checked)} />
            <span>
              <span className="block font-medium text-slate-200">Save generated content in History</span>
              <span className="mt-1 block text-sm text-slate-400">Saved content and prompt inputs stay in this browser. The latest 50 generations are kept.</span>
            </span>
          </label>
        </section>

        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white hover:bg-violet-500"><Save className="h-4 w-4" /> Save settings</button>
          <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 font-medium text-slate-200 hover:bg-white/10"><RotateCcw className="h-4 w-4" /> Reset defaults</button>
          {saved && <span role="status" className="inline-flex items-center gap-1 text-sm text-emerald-300"><Check className="h-4 w-4" /> Saved in this browser</span>}
          {!saved && preferences.language.trim().length === 0 && <span className="text-sm text-amber-300">Enter a language before saving.</span>}
        </div>
      </form>
    </div>
  );
}
