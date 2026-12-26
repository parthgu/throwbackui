import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@throwbackui/react/card";
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";

const stats = [
  { label: "Orders", value: "1,284", change: "8% more than last week", up: true },
  { label: "Average order", value: "$46.20", change: "3% less than last week", up: false },
  { label: "New customers", value: "312", change: "21% more than last week", up: true },
];

export default function CardStats() {
  return (
    <div className="grid w-full max-w-3xl gap-3 sm:grid-cols-3">
      {stats.map(({ label, value, change, up }) => (
        <Card key={label} size="sm" className="gap-2">
          <CardHeader>
            <CardDescription>{label}</CardDescription>
            <CardTitle className="text-2xl tabular-nums group-data-[size=sm]/card:text-2xl">
              {value}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex items-start gap-1 text-sm text-tb-ink-muted">
            {up ? (
              <ArrowUpIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            ) : (
              <ArrowDownIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            )}
            {change}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
