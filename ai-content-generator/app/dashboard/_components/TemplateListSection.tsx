"use client";

import React, { useEffect, useState } from "react";
import Templates from "@/app/(data)/Templates";
import TemplateCard from "./TemplateCard";

interface Props {
  userSearchInput: string;
}

export interface TEMPLATE {
  name: string;
  desc: string;
  category: string;
  icon: string;
  slug: string;
  aiPrompt: string;
  form: {
    label: string;
    field: string;
    name: string;
    required?: boolean;
  }[];
}

function TemplateListSection({ userSearchInput }: Props) {
  const [templateList, setTemplateList] = useState(Templates);

  useEffect(() => {
    if (userSearchInput) {
      const filterData = Templates.filter((item) =>
        item.name.toLowerCase().includes(userSearchInput.toLowerCase())
      );

      setTemplateList(filterData);
    } else {
      setTemplateList(Templates);
    }
  }, [userSearchInput]);

  return (
    <div className="mt-10">
      {/* Section Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white">
            AI Templates
          </h2>

          <p className="mt-2 text-slate-400">
            Choose from our collection of powerful AI tools
          </p>
        </div>

        <div className="hidden md:flex items-center rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2">
          <span className="text-sm text-violet-300">
            {templateList.length} Templates
          </span>
        </div>
      </div>

      {/* Templates Grid */}
     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {templateList.map((item, index) => (
          <TemplateCard key={index} item={item} />
        ))}
      </div>
    </div>
  );
}

export default TemplateListSection;