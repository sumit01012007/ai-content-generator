"use client";

import React, { useState } from "react";
import Image from "next/image";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { getUserPreferences, saveGeneration } from "@/lib/dashboard-storage";

interface FormField {
  label: string;
  field: "input" | "textarea";
  name: string;
  required?: boolean;
}

interface TEMPLATE {
  name: string;
  desc: string;
  icon: string;
  slug: string;
  form?: FormField[];
}
interface Props {
  selectedTemplate?: TEMPLATE;
  setAiOutput: (output: string) => void;
}

 function FormSection({
  selectedTemplate,
  setAiOutput,
}: Props) {
  const [loading, setLoading] = useState(false);
const onSubmit = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  if (!selectedTemplate) return;

  setLoading(true);

  try {
    // Read form data
    const formData = new FormData(e.currentTarget);
    const formValues = Object.fromEntries(formData.entries());

    // Build prompt
    let prompt = `Template: ${selectedTemplate.name}\n\n`;
    const preferences = getUserPreferences();

    Object.entries(formValues).forEach(([key, value]) => {
      prompt += `${key}: ${value}\n`;
    });

    prompt +=
      `\nGenerate high-quality content based on the above information.\n` +
      `Writing tone: ${preferences.tone}.\n` +
      `Output language: ${preferences.language}.\n` +
      `Output length: ${preferences.outputLength}.`;

    // Call API
    const response = await fetch("/api/generate-content", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    // Read response ONLY ONCE
    const result = await response.json();

    console.log("API Response:", result);

    if (!response.ok) {
      throw new Error(result.error || "Failed to generate content");
    }

    // Success
   
   console.log("Generated Output:", result.output);

// Send output to parent component
let output = result.output;

if (selectedTemplate.slug === "write-code") {
  output = output.replace(/```/g, "");
}

setAiOutput(output);
    if (preferences.saveHistory) {
      saveGeneration({
        templateSlug: selectedTemplate.slug,
        templateName: selectedTemplate.name,
        inputSummary: Object.entries(formValues).map(
          ([key, value]) => `${key}: ${String(value)}`
        ),
        content: output,
      });
    }

  } catch (error: unknown) {
    console.error("Error:", error);
    alert(error instanceof Error ? error.message : "Something went wrong");
  } finally {
    setLoading(false);
  }
};
  if (!selectedTemplate) {
    return (
      <div className="h-full rounded-3xl border border-white/10 bg-[#111827]/80 backdrop-blur-xl p-8">
        <h2 className="text-2xl font-bold text-white">
          Template Not Found
        </h2>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto rounded-3xl border border-white/10 bg-[#111827]/80 backdrop-blur-xl p-8 shadow-xl">
      {/* Header */}

      <div className="flex items-center gap-5">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-blue-500/20">
          <Image
            src={selectedTemplate.icon}
            alt={selectedTemplate.name}
            width={50}
            height={50}
          />
        </div>

        <div>
          <h2 className="text-3xl font-bold text-white">
            {selectedTemplate.name}
          </h2>

          <p className="mt-2 text-slate-400">
            {selectedTemplate.desc}
          </p>
        </div>
      </div>

      {/* Form */}

      <form
        className="mt-8 space-y-6"
        onSubmit={onSubmit}
      >
        {selectedTemplate.form?.map((item, index) => (
          <div key={index}>
            <label className="mb-3 block text-sm font-medium text-slate-300">
              {item.label}
            </label>

            {item.field === "input" ? (
              <Input
                name={item.name}
                required={item.required}
                placeholder={item.label}
                className="h-12 border-white/10 bg-black/20 text-white placeholder:text-slate-500 focus:border-violet-500"
              />
            ) : (
              <Textarea
                name={item.name}
                required={item.required}
                placeholder={item.label}
                className="min-h-[140px] border-white/10 bg-black/20 text-white placeholder:text-slate-500 focus:border-violet-500"
              />
            )}
          </div>
        ))}

        <Button
          type="submit"
          disabled={loading}
          className="w-full h-12 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-blue-600 text-white font-semibold transition-all duration-300 hover:scale-[1.02]"
        >
          <Sparkles className="mr-2 h-4 w-4" />

          {loading ? "Generating..." : "Generate Content"}
        </Button>
      </form>
    </div>
  );
}

export default FormSection;
