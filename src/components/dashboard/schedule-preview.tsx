import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin } from "lucide-react";
import { getTodayClasses, scheduleClasses } from "@/data/mock-data";
import Link from "next/link";

export function SchedulePreview() {
  // Show today's classes, or Monday's if weekend
  let classes = getTodayClasses();
  if (classes.length === 0) {
    classes = scheduleClasses.filter((c) => c.day === "Monday").slice(0, 3);
  }
  classes = classes.slice(0, 3);

  return (
    <Card className="border-gray-200 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base font-semibold">Today&apos;s Schedule</CardTitle>
        <Link href="/schedule" className="text-sm text-blue-600 hover:underline">
          View all
        </Link>
      </CardHeader>
      <CardContent className="space-y-3">
        {classes.map((cls) => (
          <div
            key={cls.id}
            className="flex items-start gap-3 rounded-lg border border-gray-100 bg-gray-50/50 p-3"
          >
            <div className={`mt-0.5 h-10 w-1 rounded-full ${cls.color}`} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-gray-900 truncate">{cls.subject}</p>
                {cls.cancelled && (
                  <Badge variant="destructive" className="text-[10px] px-1.5 py-0">
                    Cancelled
                  </Badge>
                )}
              </div>
              <div className="mt-1 flex items-center gap-3 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {cls.time} – {cls.endTime}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {cls.location}
                </span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
