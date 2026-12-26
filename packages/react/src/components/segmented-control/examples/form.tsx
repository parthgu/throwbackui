"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import { SegmentedControl, SegmentedControlItem } from "@throwbackui/react/segmented-control";

export default function SegmentedControlForm() {
  const [saved, setSaved] = useState("");

  return (
    <form
      className="flex w-full max-w-xs flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(String(new FormData(event.currentTarget).get("size")));
      }}
    >
      <div className="flex flex-col gap-1.5">
        <span id="size-label" className="font-medium">
          T-shirt size
        </span>
        <SegmentedControl aria-labelledby="size-label" name="size" defaultValue="M" className="w-full">
          <SegmentedControlItem value="S">S</SegmentedControlItem>
          <SegmentedControlItem value="M">M</SegmentedControlItem>
          <SegmentedControlItem value="L">L</SegmentedControlItem>
          <SegmentedControlItem value="XL">XL</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <Button type="submit">Add to bag</Button>
      <p role="status" className="min-h-5 text-center text-sm text-tb-ink-muted">
        {saved ? `Added one in size ${saved}.` : ""}
      </p>
    </form>
  );
}
