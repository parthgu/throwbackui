import { Badge } from "@throwbackui/react/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@throwbackui/react/card";
import { TriangleAlertIcon } from "lucide-react";

export default function BadgeInCard() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>
          <h2>Invoice 2041</h2>
        </CardTitle>
        <CardDescription>Harbor Studio</CardDescription>
        <CardAction>
          <Badge variant="destructive">
            <TriangleAlertIcon aria-hidden="true" data-icon="inline-start" />
            6 days late
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-1.5">
        <Badge variant="secondary">Design</Badge>
        <Badge variant="secondary">Hosting</Badge>
        <Badge variant="outline">Paid by bank transfer</Badge>
      </CardContent>
    </Card>
  );
}
