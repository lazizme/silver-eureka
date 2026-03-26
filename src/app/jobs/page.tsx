"use client";

import { useState } from "react";
import { JobCard } from "@/components/jobs/job-card";
import { JobFilters } from "@/components/jobs/job-filters";
import { jobs } from "@/data/mock-data";

export default function JobsPage() {
  const [selectedType, setSelectedType] = useState("All");

  const filtered =
    selectedType === "All" ? jobs : jobs.filter((j) => j.type === selectedType);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Jobs</h1>
        <p className="text-sm text-gray-500 mt-1">Student-friendly opportunities</p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <JobFilters selectedType={selectedType} setSelectedType={setSelectedType} />
      </div>

      {filtered.length === 0 ? (
        <div className="flex h-48 items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white">
          <p className="text-sm text-gray-500">No jobs match your filter</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
