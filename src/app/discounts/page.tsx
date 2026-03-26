"use client";

import { useState } from "react";
import { DiscountCard } from "@/components/discounts/discount-card";
import { DiscountFilters } from "@/components/discounts/discount-filters";
import { discounts } from "@/data/mock-data";

export default function DiscountsPage() {
  const [selectedStore, setSelectedStore] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered = discounts.filter((d) => {
    if (selectedStore !== "All" && d.store !== selectedStore) return false;
    if (selectedCategory !== "All" && d.category !== selectedCategory) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Discounts</h1>
        <p className="text-sm text-gray-500 mt-1">Best deals from local stores</p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <DiscountFilters
          selectedStore={selectedStore}
          setSelectedStore={setSelectedStore}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="flex h-48 items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white">
          <p className="text-sm text-gray-500">No discounts match your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((discount) => (
            <DiscountCard key={discount.id} discount={discount} />
          ))}
        </div>
      )}
    </div>
  );
}
