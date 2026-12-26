"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import { SegmentedControl, SegmentedControlItem } from "@throwbackui/react/segmented-control";

const tones = {
  Blue: { variant: "default", label: "Publish", use: "Blue marks the main action, so there is one on a screen." },
  Silver: { variant: "secondary", label: "Cancel", use: "Silver is for every other button." },
  Red: { variant: "destructive", label: "Delete", use: "Red is for deleting, and for messages that failed." },
} as const;

/** One real button, six times as large, with a line to each part of the material. */
export function Anatomy() {
  const [tone, setTone] = useState<keyof typeof tones>("Blue");
  const { variant, label, use } = tones[tone];

  return (
    <div className="flex flex-col items-center">
      <div className="flex w-full flex-col items-center md:h-120 md:justify-center">
        <div className="relative max-md:flex max-md:w-full max-md:flex-col max-md:items-center max-md:pt-14 max-md:pb-10">
          <Button variant={variant} className="w-28 [zoom:2.6] md:[zoom:4] lg:[zoom:4.6]">
            {label}
          </Button>
          <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-4 md:contents">
            <Note title="A highlight" text="Crisp and white, along the top" className="md:bottom-[84%] md:left-[22%] md:items-start md:pb-14 md:after:bottom-0" />
            <Note title="A thin edge" text="Dark, so it stands out from tiles" className="md:bottom-[97%] md:left-[80%] md:items-start md:pb-10 md:after:bottom-0" />
            <Note title="A deeper band" text="Low down, with light under it" className="md:top-[80%] md:left-[12%] md:justify-end md:pt-18 md:after:top-0" />
            <Note title="One shadow" text="Soft, and the same for them all" className="md:top-[108%] md:left-[70%] md:justify-end md:pt-10 md:after:top-0" />
          </ul>
        </div>
      </div>
      <SegmentedControl aria-label="Color of the button" value={tone} onValueChange={setTone} className="flex w-full max-w-72">
        {(Object.keys(tones) as (keyof typeof tones)[]).map((name) => (
          <SegmentedControlItem key={name} value={name}>
            {name}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
      <p role="status" className="mt-4 text-center text-tb-ink-muted">
        {use}
      </p>
    </div>
  );
}

/** A line that stands on the part it is about, with the text at the far end. */
function Note({ title, text, className }: { title: string; text: string; className: string }) {
  return (
    <li
      className={`flex flex-col md:pointer-events-none md:absolute md:w-52 md:border-l md:border-tb-ink md:pl-3 md:leading-snug md:after:absolute md:after:-left-[3.5px] md:after:size-1.5 md:after:rounded-full md:after:bg-tb-ink ${className}`}
    >
      <span className="font-medium">{title}</span>
      <span className="text-sm text-tb-ink-muted">{text}</span>
    </li>
  );
}
