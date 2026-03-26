import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock } from "lucide-react";
import { type Job } from "@/data/mock-data";

const typeColors: Record<string, string> = {
  "Full-time": "bg-blue-50 text-blue-700",
  "Part-time": "bg-green-50 text-green-700",
  Internship: "bg-purple-50 text-purple-700",
  Remote: "bg-amber-50 text-amber-700",
};

interface JobCardProps {
  job: Job;
}

export function JobCard({ job }: JobCardProps) {
  return (
    <Card className="border-gray-200 shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          {/* Company logo */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-lg font-bold text-gray-600">
            {job.logo}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-gray-900">{job.title}</h3>
                <p className="text-sm text-gray-500">{job.company}</p>
              </div>
              <Badge className={`shrink-0 ${typeColors[job.type] || ""}`}>{job.type}</Badge>
            </div>

            <p className="mt-2 text-sm text-gray-600 line-clamp-2">{job.description}</p>

            <div className="mt-3 flex items-center gap-4 text-xs text-gray-400">
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {job.location}
              </span>
              {job.salary && (
                <span className="font-medium text-green-600">{job.salary}</span>
              )}
              <span className="ml-auto flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {job.postedAt}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
