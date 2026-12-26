"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@throwbackui/react/card";
import { Input } from "@throwbackui/react/input";

export default function CardSettings() {
  const [saved, setSaved] = useState(false);

  return (
    <form
      className="w-full max-w-lg"
      onChange={() => setSaved(false)}
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(true);
      }}
    >
      <Card>
        <CardHeader>
          <CardTitle>
            <h2>Workspace</h2>
          </CardTitle>
          <CardDescription>Everyone you invite can see this.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-5">
          <div className="grid gap-2">
            <label htmlFor="workspace-name" className="font-medium">
              Name
            </label>
            <Input id="workspace-name" name="name" defaultValue="Harbor Studio" required />
          </div>
          <div className="grid gap-2">
            <label htmlFor="workspace-email" className="font-medium">
              Email for invoices
            </label>
            <Input
              id="workspace-email"
              name="email"
              type="email"
              defaultValue="accounts@example.com"
              aria-describedby="workspace-email-help"
            />
            <p id="workspace-email-help" className="text-sm text-tb-ink-muted">
              One email on the first day of each month.
            </p>
          </div>
        </CardContent>
        <CardFooter className="justify-between gap-4">
          <p role="status" className="text-sm text-tb-ink-muted">
            {saved ? "Saved" : ""}
          </p>
          <Button type="submit">Save changes</Button>
        </CardFooter>
      </Card>
    </form>
  );
}
