"use client";

import { useState } from "react";
import { Calendar } from "@throwbackui/react/calendar";

export default function CalendarBasic() {
  const [day, setDay] = useState<Date | undefined>(new Date(2026, 11, 16));

  return (
    <Calendar
      mode="single"
      aria-label="Release day"
      defaultMonth={day}
      selected={day}
      onSelect={setDay}
      className="rounded-(--tb-radius-tile) border border-tb-line bg-tb-surface"
    />
  );
}
