"use client";

import { useState } from "react";
import { Button } from "@throwbackui/react/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@throwbackui/react/drawer";
import { Field, FieldLabel } from "@throwbackui/react/field";
import { Input } from "@throwbackui/react/input";
import { Textarea } from "@throwbackui/react/textarea";

export default function DrawerForm() {
  const [open, setOpen] = useState(false);

  return (
    <Drawer open={open} onOpenChange={setOpen} swipeDirection="right">
      <DrawerTrigger render={<Button variant="secondary" />}>Edit contact</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Edit contact</DrawerTitle>
          <DrawerDescription>Changes are shared with your team.</DrawerDescription>
        </DrawerHeader>
        <form
          className="flex flex-1 flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            setOpen(false);
          }}
        >
          <Field name="name">
            <FieldLabel>Name</FieldLabel>
            <Input required defaultValue="Ines Lindqvist" autoComplete="off" />
          </Field>
          <Field name="email">
            <FieldLabel>Email</FieldLabel>
            <Input type="email" defaultValue="ines@example.com" autoComplete="off" />
          </Field>
          <Field name="notes">
            <FieldLabel>Notes</FieldLabel>
            <Textarea defaultValue="Prefers a call in the morning." />
          </Field>
          <DrawerFooter>
            <DrawerClose render={<Button variant="secondary" />}>Cancel</DrawerClose>
            <Button type="submit">Save</Button>
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  );
}
