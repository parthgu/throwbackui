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
import { CheckIcon } from "lucide-react";

const plans = [
  {
    name: "Solo",
    price: "$0",
    description: "For trying things out",
    features: ["3 projects", "1 GB of storage", "Help by email"],
    action: "Start for free",
  },
  {
    name: "Team",
    price: "$12",
    description: "For small teams",
    features: ["As many projects as you like", "100 GB of storage", "Help within a day"],
    action: "Choose Team",
    popular: true,
  },
];

export default function CardPricing() {
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
      {plans.map(({ name, price, description, features, action, popular }) => (
        <Card key={name}>
          <CardHeader>
            <CardTitle>
              <h2>{name}</h2>
            </CardTitle>
            <CardDescription>{description}</CardDescription>
            {popular ? (
              <CardAction>
                <Badge>Most popular</Badge>
              </CardAction>
            ) : null}
          </CardHeader>
          <CardContent className="flex flex-1 flex-col gap-6">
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
            <Button variant={popular ? "default" : "secondary"}>{action}</Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
