"use client";

import { useState } from "react";
import { Calendar } from "@throwbackui/react/calendar";

export default function CalendarDropdowns() {
  const [birthday, setBirthday] = useState<Date | undefined>(new Date(1994, 4, 12));

  return (
    <Calendar
      mode="single"
      captionLayout="dropdown"
      startMonth={new Date(1926, 0)}
      endMonth={new Date(2026, 11)}
      aria-label="Date of birth"
      defaultMonth={birthday}
      selected={birthday}
      onSelect={setBirthday}
      className="rounded-(--tb-radius-tile) border border-tb-line bg-tb-surface"
    />
  );
}
