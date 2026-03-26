import { Home, Briefcase, CalendarDays } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { stats } from "@/data/mock-data";

const items = [
  {
    label: "New Listings",
    value: stats.newListings,
    icon: Home,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    label: "Open Jobs",
    value: stats.openJobs,
    icon: Briefcase,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    label: "Upcoming Events",
    value: stats.upcomingEvents,
    icon: CalendarDays,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
];

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {items.map((item) => (
        <Card key={item.label} className="border-gray-200 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${item.bg}`}>
              <item.icon className={`h-5 w-5 ${item.color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{item.value}</p>
              <p className="text-sm text-gray-500">{item.label}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
