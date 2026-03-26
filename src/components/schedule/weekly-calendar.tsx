"use client";

import { Badge } from "@/components/ui/badge";
import { Clock, MapPin } from "lucide-react";
import { scheduleClasses, type ScheduleClass } from "@/data/mock-data";
import { cn } from "@/lib/utils";
import { useState } from "react";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const;
const TIME_SLOTS = ["08:30", "10:30", "12:00", "14:00", "16:00"];

function getSlotIndex(time: string): number {
  return TIME_SLOTS.findIndex((t) => t === time);
}

export function WeeklyCalendar() {
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  const filteredClasses = selectedDay
    ? scheduleClasses.filter((c) => c.day === selectedDay)
    : scheduleClasses;

  const byDay: Record<string, ScheduleClass[]> = {};
  for (const day of DAYS) {
    byDay[day] = filteredClasses.filter((c) => c.day === day);
  }

  return (
    <div className="space-y-4">
      {/* Day filter pills */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setSelectedDay(null)}
          className={cn(
            "rounded-full px-4 py-1.5 text-sm font-medium transition-colors whitespace-nowrap",
            selectedDay === null
              ? "bg-blue-700 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          )}
        >
          All Days
        </button>
        {DAYS.map((day) => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-colors whitespace-nowrap",
              selectedDay === day
                ? "bg-blue-700 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            )}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Desktop grid */}
      <div className="hidden lg:block overflow-x-auto">
        <div className="min-w-[800px]">
          <div className="grid grid-cols-6 gap-px bg-gray-200 rounded-t-xl overflow-hidden">
            <div className="bg-gray-50 p-3 text-xs font-semibold text-gray-500">Time</div>
            {DAYS.map((day) => (
              <div key={day} className="bg-gray-50 p-3 text-center text-xs font-semibold text-gray-500">
                {day}
              </div>
            ))}
          </div>

          {TIME_SLOTS.map((time) => (
            <div key={time} className="grid grid-cols-6 gap-px bg-gray-200">
              <div className="flex items-center bg-white p-3 text-sm font-medium text-gray-500">
                {time}
              </div>
              {DAYS.map((day) => {
                const cls = scheduleClasses.find(
                  (c) => c.day === day && getSlotIndex(c.time) === getSlotIndex(time)
                );
                return (
                  <div key={day} className="bg-white p-2 min-h-[80px]">
                    {cls && (
                      <div
                        className={cn(
                          "rounded-lg p-2.5 text-white h-full",
                          cls.cancelled ? "opacity-60" : "",
                          cls.color
                        )}
                      >
                        <div className="flex items-center gap-1 flex-wrap">
                          <p className="text-xs font-semibold leading-tight line-clamp-2">
                            {cls.subject}
                          </p>
                          {cls.cancelled && (
                            <Badge variant="destructive" className="text-[9px] px-1 py-0 bg-red-600">
                              Cancelled
                            </Badge>
                          )}
                        </div>
                        <p className="mt-1 text-[10px] text-white/80">{cls.location}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
          <div className="h-px bg-gray-200 rounded-b-xl" />
        </div>
      </div>

      {/* Mobile list view */}
      <div className="lg:hidden space-y-4">
        {DAYS.filter((day) => byDay[day].length > 0).map((day) => (
          <div key={day}>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">{day}</h3>
            <div className="space-y-2">
              {byDay[day].map((cls) => (
                <div
                  key={cls.id}
                  className={cn(
                    "flex items-start gap-3 rounded-xl border p-4",
                    cls.cancelled ? "border-red-200 bg-red-50/50" : "border-gray-200 bg-white"
                  )}
                >
                  <div className={`mt-0.5 h-12 w-1.5 rounded-full ${cls.color}`} />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-gray-900">{cls.subject}</p>
                      {cls.cancelled && (
                        <Badge variant="destructive" className="text-[10px] px-1.5 py-0">
                          Cancelled
                        </Badge>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm text-gray-500">{cls.professor}</p>
                    <div className="mt-2 flex items-center gap-4 text-xs text-gray-400">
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
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
