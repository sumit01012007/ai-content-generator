"use client";

import React, { useState } from "react";
import SearchSection from "./_components/SearchSection";
import TemplateListSection from "./_components/TemplateListSection";

function Dashboard() {
  const [userSearchInput, setUserSearchInput] = useState("");

  return (
    <div className="space-y-8">
      <SearchSection
        onSearchInput={(value) => setUserSearchInput(value)}
      />

      <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
        <TemplateListSection
          userSearchInput={userSearchInput}
        />
      </div>
    </div>
  );
}

export default Dashboard;