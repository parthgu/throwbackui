"use client";

import { useId, useState } from "react";
import { Slider } from "@throwbackui/react/slider";

export default function SliderRange() {
  const id = useId();
  const [price, setPrice] = useState([80, 220]);

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <div className="flex items-baseline justify-between gap-4">
        <span id={id} className="font-medium">
          Price per night
        </span>
        <span className="text-sm text-tb-ink-muted tabular-nums">
          ${price[0]} to ${price[1]}
        </span>
      </div>
      <Slider
        aria-labelledby={id}
        thumbLabels={["Lowest price", "Highest price"]}
        value={price}
        onValueChange={setPrice}
        max={400}
        step={10}
        minStepsBetweenValues={2}
        format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
      />
    </div>
  );
}
