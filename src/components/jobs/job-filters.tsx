"use client";

import { cn } from "@/lib/utils";

interface JobFiltersProps {
  selectedType: string;
  setSelectedType: (val: string) => void;
}

const types = ["All", "Full-time", "Part-time", "Internship", "Remote"];

export function JobFilters({ selectedType, setSelectedType }: JobFiltersProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium text-gray-700 shrink-0">Type:</span>
      <div className="flex flex-wrap gap-1.5">
        {types.map((type) => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={cn(
              "rounded-full px-3 py-1 text-sm font-medium transition-colors",
              selectedType === type
                ? "bg-blue-700 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            )}
          >
            {type}
          </button>
        ))}
      </div>
    </div>
  );
}
