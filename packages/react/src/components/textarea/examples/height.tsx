"use client";

import { Field, FieldGroup, FieldLabel } from "@throwbackui/react/field";
import { Textarea } from "@throwbackui/react/textarea";

export default function TextareaHeight() {
  return (
    <FieldGroup className="max-w-sm">
      <Field name="note">
        <FieldLabel>Starts as one line</FieldLabel>
        <Textarea rows={1} placeholder="Add a note" className="resize-none" />
      </Field>
      <Field name="summary">
        <FieldLabel>Stops growing after five lines</FieldLabel>
        <Textarea
          className="max-h-34"
          defaultValue={
            "Monday: moved the archive.\nTuesday: fixed the search.\nWednesday: wrote the guide.\nThursday: answered questions.\nFriday: checked the backups.\nSaturday: nothing."
          }
        />
      </Field>
    </FieldGroup>
  );
}
