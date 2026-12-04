"use client";

import dynamic from "next/dynamic";
import "@toast-ui/editor/dist/toastui-editor.css";
import { Copy, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useRef } from "react";

const Editor = dynamic(
  () => import("@toast-ui/react-editor").then((mod) => mod.Editor),
  {
    ssr: false,
  }
);

interface OutputSectionProps {
  aiOutput: string;
}

export default function OutputSection({
  aiOutput,
}: OutputSectionProps) {
  const editorRef = useRef<any>(null);

  useEffect(() => {
    if (editorRef.current && aiOutput) {
      const editor = editorRef.current.getInstance();
      editor.setMarkdown(aiOutput || "");
editor.moveCursorToStart();
    }
  }, [aiOutput]);

  const copyToClipboard = async () => {
    const editor = editorRef.current?.getInstance();

    if (!editor) return;

    await navigator.clipboard.writeText(editor.getMarkdown());

    alert("Content Copied!");
  };

  return (
    <div className="h-full rounded-3xl border border-white/10 bg-[#111827]/80 shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 p-5">
        <div>
          <h2 className="text-xl font-bold text-white">
            Generated Content
          </h2>

          <p className="text-sm text-slate-400">
            AI Output
          </p>
        </div>

        <Button onClick={copyToClipboard}>
          <Copy className="mr-2 h-4 w-4" />
          Copy
        </Button>
      </div>

      {/* Status */}
      <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
        <Sparkles className="h-4 w-4 text-violet-500" />
        <span className="text-sm text-slate-400">
          AI Preview
        </span>
      </div>

      {/* Editor */}
      <Editor
        ref={editorRef}
        initialValue="result will be here"
        previewStyle="vertical"
        height="600px"
        initialEditType="wysiwyg"
        useCommandShortcut={true}
      />
    </div>
  );
}
