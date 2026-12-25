"use client";

import { SegmentedControl, SegmentedControlItem } from "@throwbackui/react/segmented-control";

export default function SegmentedControlBasic() {
  return (
    <SegmentedControl aria-label="Billing" defaultValue="month">
      <SegmentedControlItem value="month">Monthly</SegmentedControlItem>
      <SegmentedControlItem value="year">Yearly</SegmentedControlItem>
    </SegmentedControl>
  );
}
