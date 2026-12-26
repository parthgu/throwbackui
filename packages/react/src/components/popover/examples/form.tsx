"use client";

import { useState } from "react";
import { Field } from "@base-ui/react/field";
import { Form } from "@base-ui/react/form";
import { Button } from "@throwbackui/react/button";
import { Input } from "@throwbackui/react/input";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@throwbackui/react/popover";

export default function PopoverForm() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Spring launch");

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
      <span className="font-medium">{name}</span>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button variant="secondary" />}>Rename</PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>Rename the project</PopoverTitle>
          <Form
            className="flex flex-col gap-4"
            onFormSubmit={(values) => {
              setName(String(values.name));
              setOpen(false);
            }}
          >
            <Field.Root name="name" className="flex flex-col gap-1.5">
              <Field.Label className="w-fit text-sm text-tb-ink-muted">Name</Field.Label>
              <Input required defaultValue={name} autoComplete="off" />
              <Field.Error className="text-sm text-tb-danger">Write a name first.</Field.Error>
            </Field.Root>
            <div className="flex justify-end gap-2">
              <Button variant="secondary" size="sm" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" size="sm">
                Save
              </Button>
            </div>
          </Form>
        </PopoverContent>
      </Popover>
    </div>
  );
}
