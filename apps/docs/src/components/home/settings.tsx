"use client";

import { useState } from "react";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@throwbackui/react/field";
import { Switch } from "@throwbackui/react/switch";
import { ToggleGroup, ToggleGroupItem } from "@throwbackui/react/toggle-group";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];

export function Settings() {
  const [reminders, setReminders] = useState(true);

  return (
    <FieldGroup>
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel>Mentions</FieldLabel>
          <FieldDescription>When someone mentions you.</FieldDescription>
        </FieldContent>
        <Switch defaultChecked />
      </Field>
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel>Reminders</FieldLabel>
          <FieldDescription>Sent at 9:00 on the days you choose.</FieldDescription>
        </FieldContent>
        <Switch checked={reminders} onCheckedChange={setReminders} />
      </Field>
      <div className="flex flex-col gap-2">
        <FieldTitle id="reminder-days">Remind me on</FieldTitle>
        <ToggleGroup
          multiple
          variant="outline"
          spacing={0}
          aria-labelledby="reminder-days"
          defaultValue={["Mon", "Thu"]}
          disabled={!reminders}
          className="w-full"
        >
          {days.map((day) => (
            <ToggleGroupItem key={day} value={day} className="flex-1 px-0">
              {day}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
    </FieldGroup>
  );
}
