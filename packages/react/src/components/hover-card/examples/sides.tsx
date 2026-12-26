"use client";

import { HoverCard, HoverCardContent, HoverCardTrigger } from "@throwbackui/react/hover-card";

const sides = ["top", "right", "bottom", "left"] as const;

export default function HoverCardSides() {
  return (
    <ul className="flex flex-wrap justify-center gap-6">
      {sides.map((side) => (
        <li key={side}>
          <HoverCard>
            <HoverCardTrigger
              href={`#${side}`}
              delay={100}
              className="capitalize underline underline-offset-4"
            >
              {side}
            </HoverCardTrigger>
            <HoverCardContent side={side} className="w-56">
              <p className="font-medium">Release 2.4</p>
              <p className="text-sm text-tb-ink-muted">Published on 12 March.</p>
            </HoverCardContent>
          </HoverCard>
        </li>
      ))}
    </ul>
  );
}
