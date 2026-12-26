"use client";

import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@throwbackui/react/alert-dialog";
import { Button } from "@throwbackui/react/button";

export default function AlertDialogLoading() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function cancelPlan() {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
    setOpen(false);
  }

  return (
    <AlertDialog open={open} onOpenChange={(next) => !loading && setOpen(next)}>
      <AlertDialogTrigger render={<Button variant="secondary" />}>Cancel plan</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Cancel the Team plan?</AlertDialogTitle>
          <AlertDialogDescription>
            It stays active until 31 January. After that, projects are read-only.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={loading}>Keep the plan</AlertDialogCancel>
          <AlertDialogAction variant="destructive" loading={loading} onClick={cancelPlan}>
            Cancel plan
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
