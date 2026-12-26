"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { Calendar } from "@throwbackui/react/calendar";
import { DatePicker } from "@throwbackui/react/date-picker";

const frame = "min-h-100 w-83.5 max-w-full rounded-3xl border border-tb-line bg-tb-surface";
const subscribe = () => () => {};

/** This page is built ahead of time, so today's date is only known in the browser. */
function useInBrowser() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

function daysFromToday(days: number) {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return date;
}

export function CalendarExamples() {
  const inBrowser = useInBrowser();
  return (
    <div className="flex flex-wrap gap-5">
      <div className={frame}>{inBrowser ? <OneDay /> : null}</div>
      <div className={frame}>{inBrowser ? <Range /> : null}</div>
    </div>
  );
}

function OneDay() {
  const [day, setDay] = useState<Date | undefined>(() => daysFromToday(-3));
  return (
    <Calendar
      mode="single"
      fixedWeeks
      captionLayout="dropdown"
      aria-label="One day"
      startMonth={daysFromToday(-3650)}
      endMonth={daysFromToday(3650)}
      defaultMonth={day}
      selected={day}
      onSelect={setDay}
    />
  );
}

function Range() {
  const [range, setRange] = useState<{ from: Date | undefined; to?: Date } | undefined>(() => ({
    from: daysFromToday(-12),
    to: daysFromToday(-4),
  }));
  return (
    <Calendar
      mode="range"
      fixedWeeks
      aria-label="A range"
      defaultMonth={range?.from}
      selected={range}
      onSelect={setRange}
    />
  );
}

export function DatePickerExamples() {
  const id = useId();
  const [day, setDay] = useState<Date>();
  const [range, setRange] = useState<{ from: Date | undefined; to?: Date }>();

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6">
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-day`} className="w-fit font-medium">Release date</label>
        <DatePicker id={`${id}-day`} value={day} onValueChange={setDay} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-range`} className="w-fit font-medium">Test period</label>
        <DatePicker id={`${id}-range`} mode="range" value={range} onValueChange={setRange} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-off`} className="w-fit font-medium">Disabled</label>
        <DatePicker id={`${id}-off`} disabled />
      </div>
    </div>
  );
}
