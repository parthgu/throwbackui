"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@throwbackui/react/dialog";
import { Input } from "@throwbackui/react/input";

export default function DialogBasic() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Spring launch");

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="secondary" />}>Rename project</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename project</DialogTitle>
          <DialogDescription>Everyone in the project sees the new name.</DialogDescription>
        </DialogHeader>
        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            setName(String(new FormData(event.currentTarget).get("name")));
            setOpen(false);
          }}
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="project-name" className="w-fit font-medium">
              Name
            </label>
            <Input id="project-name" name="name" defaultValue={name} required autoComplete="off" />
          </div>
          <DialogFooter>
            <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
            <Button type="submit">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
