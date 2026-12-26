"use client";

import { useState } from "react";
import { Field, FieldDescription, FieldLabel } from "@throwbackui/react/field";
import { Textarea } from "@throwbackui/react/textarea";

const limit = 160;

export default function TextareaField() {
  const [bio, setBio] = useState("I make small tools for people who write.");

  return (
    <Field name="bio" className="max-w-sm">
      <FieldLabel>About you</FieldLabel>
      <Textarea value={bio} onChange={(event) => setBio(event.target.value)} maxLength={limit} />
      <FieldDescription>{bio.length} of {limit} characters</FieldDescription>
    </Field>
  );
}
