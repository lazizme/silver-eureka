"use client";

import { useState } from "react";
import { HousingFilters } from "@/components/housing/housing-filters";
import { ListingCard } from "@/components/housing/listing-card";
import { housingListings } from "@/data/mock-data";

export default function HousingPage() {
  const [maxPrice, setMaxPrice] = useState("");
  const [selectedCity, setSelectedCity] = useState("All");
  const [selectedUniversity, setSelectedUniversity] = useState("All");

  const filtered = housingListings.filter((l) => {
    if (maxPrice && l.price > Number(maxPrice)) return false;
    if (selectedCity !== "All" && l.city !== selectedCity) return false;
    if (selectedUniversity !== "All" && l.university !== selectedUniversity) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Housing</h1>
        <p className="text-sm text-gray-500 mt-1">Find your next student apartment</p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Filters sidebar */}
        <div className="w-full lg:w-64 shrink-0">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sticky top-24">
            <h2 className="text-sm font-semibold text-gray-900 mb-4">Filters</h2>
            <HousingFilters
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
              selectedCity={selectedCity}
              setSelectedCity={setSelectedCity}
              selectedUniversity={selectedUniversity}
              setSelectedUniversity={setSelectedUniversity}
            />
          </div>
        </div>

        {/* Listings grid */}
        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="flex h-48 items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white">
              <p className="text-sm text-gray-500">No listings match your filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {filtered.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
