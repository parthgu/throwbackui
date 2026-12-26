"use client";

import { useState } from "react";
import { SegmentedControl, SegmentedControlItem } from "@throwbackui/react/segmented-control";

const prices = { month: "$12 a month", year: "$108 a year" };

export default function SegmentedControlControlled() {
  const [billing, setBilling] = useState<keyof typeof prices>("month");

  return (
    <div className="flex flex-col items-center gap-4">
      <SegmentedControl aria-label="Billing" value={billing} onValueChange={setBilling}>
        <SegmentedControlItem value="month">Monthly</SegmentedControlItem>
        <SegmentedControlItem value="year">Yearly</SegmentedControlItem>
      </SegmentedControl>
      <p aria-live="polite" className="text-2xl font-medium">
        {prices[billing]}
      </p>
    </div>
  );
}
