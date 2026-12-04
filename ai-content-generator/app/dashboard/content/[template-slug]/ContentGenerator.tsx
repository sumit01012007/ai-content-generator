"use client";

import { useState } from "react";
import FormSection from "./_components/FormSection";
import OutputSection from "./_components/OutputSection";

export default function ContentGenerator({
  selectedTemplate,
}: any) {
  const [aiOutput, setAiOutput] = useState("");

  return (
    <div className="grid grid-cols-1 md:grid-cols-10 gap-5 p-5 h-screen">
      <div className="md:col-span-3">
        <FormSection
          selectedTemplate={selectedTemplate}
          setAiOutput={setAiOutput}
        />
      </div>

      <div className="md:col-span-7">
        <OutputSection aiOutput={aiOutput} />
      </div>
    </div>
  );
}