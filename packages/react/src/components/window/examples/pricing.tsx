import { Button } from "@throwbackui/react/button";
import {
  Window,
  WindowContent,
  WindowControls,
  WindowTitle,
  WindowTitleBar,
} from "@throwbackui/react/window";
import { CheckIcon } from "lucide-react";

const plans = [
  {
    name: "Solo",
    price: "$0",
    features: ["3 projects", "1 GB of storage", "Help by email"],
    action: "Start for free",
  },
  {
    name: "Team",
    price: "$12",
    features: ["Unlimited projects", "100 GB of storage", "Help within a day"],
    action: "Choose Team",
    main: true,
  },
];

export default function WindowPricing() {
  return (
    <div className="grid w-full max-w-2xl gap-5 sm:grid-cols-2">
      {plans.map(({ name, price, features, action, main }) => (
        <Window key={name}>
          <WindowTitleBar>
            <WindowControls />
            <WindowTitle>
              <h2>{name}</h2>
            </WindowTitle>
          </WindowTitleBar>
          <WindowContent className="flex flex-col gap-6">
            <p className="flex flex-wrap items-baseline gap-x-1.5">
              <span className="text-4xl font-medium">{price}</span>
              <span className="text-sm text-tb-ink-muted">a month per person</span>
            </p>
            <ul className="flex flex-1 flex-col gap-2">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <CheckIcon aria-hidden="true" className="mt-1 size-4 shrink-0 text-tb-link" />
                  {feature}
                </li>
              ))}
            </ul>
            <Button variant={main ? "default" : "secondary"}>{action}</Button>
          </WindowContent>
        </Window>
      ))}
    </div>
  );
}
