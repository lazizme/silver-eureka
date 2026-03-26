"use client";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface HousingFiltersProps {
  maxPrice: string;
  setMaxPrice: (val: string) => void;
  selectedCity: string;
  setSelectedCity: (val: string) => void;
  selectedUniversity: string;
  setSelectedUniversity: (val: string) => void;
}

const cities = ["All", "Riga"];
const universities = ["All", "RTU", "LU", "Any"];

export function HousingFilters({
  maxPrice,
  setMaxPrice,
  selectedCity,
  setSelectedCity,
  selectedUniversity,
  setSelectedUniversity,
}: HousingFiltersProps) {
  return (
    <div className="space-y-5">
      <div>
        <label className="text-sm font-medium text-gray-700">Max Price (EUR/mo)</label>
        <Input
          type="number"
          placeholder="e.g. 400"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="mt-1.5"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">City</label>
        <div className="mt-1.5 flex flex-wrap gap-2">
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={cn(
                "rounded-full px-3 py-1 text-sm font-medium transition-colors",
                selectedCity === city
                  ? "bg-blue-700 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">University</label>
        <div className="mt-1.5 flex flex-wrap gap-2">
          {universities.map((uni) => (
            <button
              key={uni}
              onClick={() => setSelectedUniversity(uni)}
              className={cn(
                "rounded-full px-3 py-1 text-sm font-medium transition-colors",
                selectedUniversity === uni
                  ? "bg-blue-700 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              {uni}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
