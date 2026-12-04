export interface GenerationRecord {
  id: string;
  templateSlug: string;
  templateName: string;
  createdAt: string;
  inputSummary: string[];
  content: string;
}

export type WritingTone = "professional" | "friendly" | "persuasive" | "creative";

export interface UserPreferences {
  tone: WritingTone;
  language: string;
  outputLength: "concise" | "balanced" | "detailed";
  saveHistory: boolean;
}

const HISTORY_KEY = "ai-content-generator:history:v1";
const PREFERENCES_KEY = "ai-content-generator:preferences:v1";

export const defaultPreferences: UserPreferences = {
  tone: "professional",
  language: "English",
  outputLength: "balanced",
  saveHistory: true,
};

export function getGenerationHistory(): GenerationRecord[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(HISTORY_KEY) ?? "[]");
    return Array.isArray(value)
      ? value.filter(
          (record): record is GenerationRecord =>
            typeof record?.id === "string" &&
            typeof record?.content === "string" &&
            typeof record?.templateName === "string"
        )
      : [];
  } catch {
    return [];
  }
}

export function saveGeneration(record: Omit<GenerationRecord, "id" | "createdAt">) {
  const history = getGenerationHistory();
  const entry: GenerationRecord = {
    ...record,
    id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
    createdAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify([entry, ...history].slice(0, 50)));
  } catch {
    // Generation should still succeed if browser storage is unavailable or full.
  }
}

export function removeGeneration(id: string) {
  try {
    localStorage.setItem(
      HISTORY_KEY,
      JSON.stringify(getGenerationHistory().filter((record) => record.id !== id))
    );
  } catch {
    // Ignore storage errors; callers can refresh to retry.
  }
}

export function clearGenerationHistory() {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Ignore storage errors.
  }
}

export function getUserPreferences(): UserPreferences {
  try {
    const saved: Partial<UserPreferences> = JSON.parse(
      localStorage.getItem(PREFERENCES_KEY) ?? "{}"
    );
    return {
      ...defaultPreferences,
      ...saved,
      tone: ["professional", "friendly", "persuasive", "creative"].includes(saved.tone ?? "")
        ? saved.tone!
        : defaultPreferences.tone,
      outputLength: ["concise", "balanced", "detailed"].includes(saved.outputLength ?? "")
        ? saved.outputLength!
        : defaultPreferences.outputLength,
      language: typeof saved.language === "string" && saved.language.trim()
        ? saved.language.trim()
        : defaultPreferences.language,
      saveHistory: typeof saved.saveHistory === "boolean"
        ? saved.saveHistory
        : defaultPreferences.saveHistory,
    };
  } catch {
    return defaultPreferences;
  }
}

export function saveUserPreferences(preferences: UserPreferences) {
  try {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
    return true;
  } catch {
    return false;
  }
}
