"use client";

import { Button } from "@throwbackui/react/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@throwbackui/react/dialog";
import { toast, Toaster } from "@throwbackui/react/toast";

export default function ToastOverDialog() {
  return (
    <>
      <Dialog>
        <DialogTrigger render={<Button variant="secondary" />}>Invite people</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invite people</DialogTitle>
            <DialogDescription>Anyone with this link can join until Friday.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button onClick={() => toast.add({ type: "success", title: "Link copied" })}>
              Copy link
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Toaster />
    </>
  );
}
