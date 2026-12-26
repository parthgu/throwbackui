import { Fragment } from "react";
import { Separator } from "@throwbackui/react/separator";

const facts = [
  ["Distance", "8.4 km"],
  ["Time", "46 min"],
  ["Climb", "120 m"],
];

export default function SeparatorVertical() {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-3">
      {facts.map(([name, value], index) => (
        <Fragment key={name}>
          {index > 0 && <Separator orientation="vertical" />}
          <div>
            <p className="text-sm text-tb-ink-muted">{name}</p>
            <p className="font-medium">{value}</p>
          </div>
        </Fragment>
      ))}
    </div>
  );
}
