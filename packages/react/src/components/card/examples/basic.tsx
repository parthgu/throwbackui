import { Badge } from "@throwbackui/react/badge";
import { Button } from "@throwbackui/react/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@throwbackui/react/card";

export default function CardBasic() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>
          <h2>Spring campaign</h2>
        </CardTitle>
        <CardDescription>Starts on March 2</CardDescription>
        <CardAction>
          <Badge variant="secondary">Draft</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>Two emails and a landing page for the new range. The copy still needs a second look.</p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button size="sm">Review</Button>
        <Button size="sm" variant="secondary">
          Share
        </Button>
      </CardFooter>
    </Card>
  );
}
