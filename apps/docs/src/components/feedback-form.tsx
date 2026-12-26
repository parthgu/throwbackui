"use client";

import { useId, useState } from "react";
import { Field } from "@base-ui/react/field";
import { Form } from "@base-ui/react/form";
import { Button } from "@throwbackui/react/button";
import { DatePicker } from "@throwbackui/react/date-picker";
import { Input } from "@throwbackui/react/input";
import { SegmentedControl, SegmentedControlItem } from "@throwbackui/react/segmented-control";
import { REPO } from "./site";

export function FeedbackForm() {
  const topicId = useId();
  const dateId = useId();
  const [seen, setSeen] = useState<Date>();
  const [topic, setTopic] = useState("Look");

  return (
    <Form
      className="flex h-full flex-col gap-5"
      onFormSubmit={(values) => {
        const url = new URL(`${REPO}/issues/new`);
        url.searchParams.set("title", `${topic}: ${values.change}`);
        if (seen) url.searchParams.set("body", `Seen on ${seen.toDateString()}`);
        window.open(url, "_blank", "noopener");
      }}
    >
      <Field.Root name="change" className="flex flex-col gap-1.5">
        <Field.Label className="w-fit font-medium">What should change?</Field.Label>
        <Input required placeholder="The menu tiles" autoComplete="off" />
        <Field.Error className="text-sm text-tb-danger" match="valueMissing">
          Write a few words first.
        </Field.Error>
        <Field.Description className="text-sm text-tb-ink-muted">
          This becomes the title of a GitHub issue.
        </Field.Description>
      </Field.Root>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={dateId} className="w-fit font-medium">
          When did you see it?
        </label>
        <DatePicker id={dateId} value={seen} onValueChange={setSeen} disabled={{ after: new Date() }} />
      </div>
      <div className="flex flex-col items-start gap-1.5">
        <span id={topicId} className="font-medium">
          What is it about?
        </span>
        <SegmentedControl aria-labelledby={topicId} value={topic} onValueChange={setTopic}>
          <SegmentedControlItem value="Look">Look</SegmentedControlItem>
          <SegmentedControlItem value="Behavior">Behavior</SegmentedControlItem>
          <SegmentedControlItem value="Copy">Copy</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <Button type="submit" variant="secondary" className="mt-auto self-start">
        Open an issue
      </Button>
    </Form>
  );
}
