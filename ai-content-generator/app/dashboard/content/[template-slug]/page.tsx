import Templates from "@/app/(data)/Templates";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import ContentGenerator from "./ContentGenerator";

export default async function CreateNewContent({
  params,
}: {
  params: Promise<{ "template-slug": string }>;
}) {
  const { "template-slug": slug } = await params;

  const selectedTemplate = Templates.find(
    (item) => item.slug === slug
  );

  if (!selectedTemplate) {
    return <div>Template Not Found</div>;
  }

  return (
    <div className="p-5">
      <Link href="/dashboard">
        <Button variant="outline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </Link>

      <ContentGenerator selectedTemplate={selectedTemplate} />
    </div>
  );
}