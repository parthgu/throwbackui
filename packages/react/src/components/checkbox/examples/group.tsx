"use client";

import { useState } from "react";
import { Checkbox, CheckboxGroup } from "@throwbackui/react/checkbox";
import { Field, FieldLabel, FieldTitle } from "@throwbackui/react/field";

const days = ["Monday", "Tuesday", "Wednesday"];

export default function CheckboxGroupExample() {
  const [chosen, setChosen] = useState(["Monday"]);

  return (
    <Field name="days" className="w-fit">
      <FieldTitle>Send reminders on</FieldTitle>
      <CheckboxGroup value={chosen} onValueChange={setChosen} allValues={days}>
        <Field orientation="horizontal">
          <Checkbox parent />
          <FieldLabel className="font-normal">Every day</FieldLabel>
        </Field>
        {days.map((day) => (
          <Field key={day} orientation="horizontal" className="ps-7.5">
            <Checkbox value={day} />
            <FieldLabel className="font-normal">{day}</FieldLabel>
          </Field>
        ))}
      </CheckboxGroup>
    </Field>
  );
}
