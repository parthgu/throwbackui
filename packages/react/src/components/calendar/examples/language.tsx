"use client";

import { useState } from "react";
import { Calendar } from "@throwbackui/react/calendar";
import { ar } from "react-day-picker/locale/ar";

export default function CalendarLanguage() {
  const [day, setDay] = useState<Date | undefined>(new Date(2026, 11, 16));

  return (
    <Calendar
      mode="single"
      locale={ar}
      dir="rtl"
      numerals="arab"
      aria-label="تاريخ الموعد"
      defaultMonth={day}
      selected={day}
      onSelect={setDay}
      className="rounded-(--tb-radius-tile) border border-tb-line bg-tb-surface"
    />
  );
}
