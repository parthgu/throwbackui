import { Card, CardContent } from "@throwbackui/react/card";
import { Separator } from "@throwbackui/react/separator";

export default function SeparatorInCard() {
  return (
    <Card className="w-full max-w-sm">
      <CardContent className="grid gap-4">
        <div className="flex justify-between gap-4">
          <span>Two nights</span>
          <span className="tabular-nums">$248.00</span>
        </div>
        <div className="flex justify-between gap-4">
          <span>Breakfast</span>
          <span className="tabular-nums">$36.00</span>
        </div>
        <Separator />
        <div className="flex justify-between gap-4 font-medium">
          <span>Total</span>
          <span className="tabular-nums">$284.00</span>
        </div>
      </CardContent>
    </Card>
  );
}
