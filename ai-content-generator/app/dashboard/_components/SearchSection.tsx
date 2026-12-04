"use client";

import React from "react";
import { Search } from "lucide-react";

interface Props {
  onSearchInput: (value: string) => void;
}

function SearchSection({ onSearchInput }: Props) {
  return (
    <div className="p-10 bg-gradient-to-br from-purple-500 via-purple-700 to-blue-600 flex flex-col items-center gap-4">
      <h2 className="text-3xl font-bold text-white">
        Browse All Templates
      </h2>

      <p className="text-white">
        What would you like to create today?
      </p>

      <div className="flex gap-2 items-center p-2 border rounded-lg bg-white w-full max-w-md">
        <Search size={20} />

        <input
          type="text"
          placeholder="Search"
          className="w-full outline-none"
          onChange={(event) => onSearchInput(event.target.value)}
        />
      </div>
    </div>
  );
}

export default SearchSection;