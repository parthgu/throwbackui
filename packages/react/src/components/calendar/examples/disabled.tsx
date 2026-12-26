"use client";

import { useState } from "react";
import { Calendar } from "@throwbackui/react/calendar";

export default function CalendarDisabled() {
  const [day, setDay] = useState<Date>();

  return (
    <Calendar
      mode="single"
      aria-label="Appointment"
      defaultMonth={new Date(2026, 11, 1)}
      disabled={[
        { dayOfWeek: [0, 6] },
        { before: new Date(2026, 11, 9) },
        { from: new Date(2026, 11, 24), to: new Date(2026, 11, 31) },
      ]}
      selected={day}
      onSelect={setDay}
      className="rounded-(--tb-radius-tile) border border-tb-line bg-tb-surface"
    />
  );
}
