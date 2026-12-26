"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import { Card, CardContent } from "@throwbackui/react/card";
import { Spinner } from "@throwbackui/react/spinner";

export default function SpinnerAnnounced() {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  function load() {
    setState("loading");
    setTimeout(() => setState("done"), 2500);
  }

  return (
    <Card className="w-full max-w-sm">
      <CardContent className="flex min-h-32 flex-col items-center justify-center gap-4 text-center">
        <p role="status" className="flex flex-col items-center gap-3">
          {state === "loading" ? <Spinner aria-hidden="true" className="size-6" /> : null}
          {state === "idle" && "Your invoices are ready to load."}
          {state === "loading" && "Loading your invoices"}
          {state === "done" && "24 invoices loaded."}
        </p>
        <Button variant="secondary" disabled={state === "loading"} focusableWhenDisabled onClick={load}>
          {state === "done" ? "Load again" : "Load invoices"}
        </Button>
      </CardContent>
    </Card>
  );
}
