"use client";

import { useState } from "react";
import { Calendar } from "@throwbackui/react/calendar";
import type { DateRange } from "react-day-picker";

export default function CalendarRange() {
  const [stay, setStay] = useState<DateRange | undefined>({
    from: new Date(2026, 11, 28),
    to: new Date(2027, 0, 6),
  });

  return (
    <Calendar
      mode="range"
      numberOfMonths={2}
      showOutsideDays={false}
      aria-label="Your stay"
      defaultMonth={stay?.from}
      selected={stay}
      onSelect={setStay}
      className="rounded-(--tb-radius-tile) border border-tb-line bg-tb-surface"
    />
  );
}
