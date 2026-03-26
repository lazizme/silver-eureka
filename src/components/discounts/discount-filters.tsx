"use client";

import { cn } from "@/lib/utils";

interface DiscountFiltersProps {
  selectedStore: string;
  setSelectedStore: (val: string) => void;
  selectedCategory: string;
  setSelectedCategory: (val: string) => void;
}

const stores = ["All", "Rimi", "Maxima", "Lidl"];
const categories = ["All", "Food", "Drinks", "Snacks", "Dairy", "Hygiene"];

export function DiscountFilters({
  selectedStore,
  setSelectedStore,
  selectedCategory,
  setSelectedCategory,
}: DiscountFiltersProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-gray-700 shrink-0">Store:</span>
        <div className="flex flex-wrap gap-1.5">
          {stores.map((store) => (
            <button
              key={store}
              onClick={() => setSelectedStore(store)}
              className={cn(
                "rounded-full px-3 py-1 text-sm font-medium transition-colors",
                selectedStore === store
                  ? "bg-blue-700 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              {store}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-gray-700 shrink-0">Category:</span>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "rounded-full px-3 py-1 text-sm font-medium transition-colors",
                selectedCategory === cat
                  ? "bg-blue-700 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
