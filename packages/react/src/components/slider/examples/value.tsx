"use client";

import { useId, useState } from "react";
import { Slider } from "@throwbackui/react/slider";

export default function SliderValue() {
  const id = useId();
  const [zoom, setZoom] = useState(1.25);

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <div className="flex items-baseline justify-between gap-4">
        <span id={id} className="font-medium">
          Zoom
        </span>
        <span className="text-sm text-tb-ink-muted tabular-nums">{Math.round(zoom * 100)}%</span>
      </div>
      <Slider
        aria-labelledby={id}
        value={zoom}
        onValueChange={setZoom}
        min={0.5}
        max={2}
        step={0.05}
        largeStep={0.25}
        format={{ style: "percent" }}
      />
    </div>
  );
}
