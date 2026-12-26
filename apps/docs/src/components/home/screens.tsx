"use client";

import { useState, type ReactNode } from "react";
import { SegmentedControl, SegmentedControlItem } from "@throwbackui/react/segmented-control";
import { Plans } from "./plans";
import { Project } from "./project";
import { Settings } from "./settings";
import { Sheet } from "./sheet";
import { Team } from "./team";

const screens = ["Project", "Team", "Pricing"] as const;

/** Three whole screens on the light, one at a time. All of them stay in the page, so none loses its state. */
export function Screens() {
  const [shown, setShown] = useState<(typeof screens)[number]>("Project");

  return (
    <>
      <SegmentedControl aria-label="Example screen" value={shown} onValueChange={setShown} className="mx-auto mt-8 flex w-full max-w-84">
        {screens.map((name) => (
          <SegmentedControlItem key={name} value={name}>
            {name}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
      <div className="mx-auto mt-8 grid max-w-5xl text-left md:mt-10">
        <Screen name="Project" shown={shown}>
          <Sheet className="mx-auto max-w-2xl">
            <Project />
          </Sheet>
        </Screen>
        <Screen name="Team" shown={shown}>
          <div className="grid gap-2 md:grid-cols-[1.35fr_1fr]">
            <Sheet title="Your team">
              <Team />
            </Sheet>
            <Sheet title="Notifications">
              <Settings />
            </Sheet>
          </div>
        </Screen>
        <Screen name="Pricing" shown={shown}>
          <Plans />
        </Screen>
      </div>
    </>
  );
}

function Screen({ name, shown, children }: { name: string; shown: string; children: ReactNode }) {
  return (
    <section aria-label={name} hidden={name !== shown} className="min-w-0">
      {children}
    </section>
  );
}
