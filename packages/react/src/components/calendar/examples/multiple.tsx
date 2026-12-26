"use client";

import { useState } from "react";
import { Calendar } from "@throwbackui/react/calendar";

export default function CalendarMultiple() {
  const [days, setDays] = useState<Date[]>([
    new Date(2026, 11, 8),
    new Date(2026, 11, 10),
    new Date(2026, 11, 17),
  ]);

  const isPicked = (day: Date) => days.some((picked) => picked.getTime() === day.getTime());

  return (
    <div className="max-w-full rounded-(--tb-radius-tile) border border-tb-line bg-tb-surface">
      <Calendar
        mode="multiple"
        required
        aria-label="Office days"
        defaultMonth={new Date(2026, 11, 1)}
        selected={days}
        onSelect={setDays}
        disabled={days.length === 5 && ((day) => !isPicked(day))}
      />
      <p aria-live="polite" className="border-t border-tb-line px-5 py-3 text-sm text-tb-ink-muted">
        {days.length} of 5 office days picked
      </p>
    </div>
  );
}
