"use client";

import { useState } from "react";
import { Badge } from "@throwbackui/react/badge";
import { Button } from "@throwbackui/react/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@throwbackui/react/card";
import { SegmentedControl, SegmentedControlItem } from "@throwbackui/react/segmented-control";
import { toast } from "@throwbackui/react/toast";
import { CheckIcon } from "lucide-react";

const plans = [
  {
    name: "Solo",
    description: "For your own projects",
    month: 0,
    features: ["3 projects", "1 GB of storage", "Help by email"],
  },
  {
    name: "Team",
    description: "For people who work together",
    month: 12,
    features: ["Any number of projects", "100 GB of storage", "Help within a day"],
    popular: true,
  },
  {
    name: "Company",
    description: "For many teams at once",
    month: 30,
    features: ["Everything in Team", "1 TB of storage", "Your own contact person"],
  },
];

export function Plans() {
  const [paid, setPaid] = useState("month");

  return (
    <div className="flex flex-col gap-4">
      <SegmentedControl aria-label="Pay by the" value={paid} onValueChange={setPaid} className="mx-auto flex w-56">
        <SegmentedControlItem value="month">Monthly</SegmentedControlItem>
        <SegmentedControlItem value="year">Yearly</SegmentedControlItem>
      </SegmentedControl>
      <div className="grid w-full gap-2 lg:grid-cols-3">
        {plans.map(({ name, description, month, features, popular }) => (
          <div
            key={name}
            className="tb-glass relative isolate flex rounded-(--tb-radius-tile-lg) p-2 [--tb-elevation:var(--tb-shadow-high)]"
          >
            <Card className="flex-1">
              <CardHeader>
                <CardTitle>
                  <h3>{name}</h3>
                </CardTitle>
                <CardDescription>{description}</CardDescription>
                {popular ? (
                  <CardAction>
                    <Badge>Popular</Badge>
                  </CardAction>
                ) : null}
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-6">
                <p className="flex flex-wrap items-baseline gap-x-1.5">
                  <span className="text-4xl font-medium tracking-[-0.03em] tabular-nums">
                    ${paid === "year" ? month * 10 : month}
                  </span>
                  <span className="text-sm text-tb-ink-muted">a {paid} per person</span>
                </p>
                <ul className="flex flex-1 flex-col gap-2">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckIcon aria-hidden="true" className="mt-1 size-4 shrink-0 text-tb-link" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={popular ? "default" : "secondary"}
                  onClick={() => toast.add({ title: `You picked ${name}`, description: "Nothing is for sale here." })}
                >
                  Choose {name}
                </Button>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
