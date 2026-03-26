import { WeeklyCalendar } from "@/components/schedule/weekly-calendar";

export default function SchedulePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Schedule</h1>
        <p className="text-sm text-gray-500 mt-1">Your weekly class schedule</p>
      </div>
      <WeeklyCalendar />
    </div>
  );
}
