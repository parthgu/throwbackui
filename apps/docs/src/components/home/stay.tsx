"use client";

import { useState } from "react";
import { Form } from "@base-ui/react/form";
import { Button } from "@throwbackui/react/button";
import { Checkbox } from "@throwbackui/react/checkbox";
import { DatePicker } from "@throwbackui/react/date-picker";
import { Field, FieldError, FieldGroup, FieldLabel, FieldTitle } from "@throwbackui/react/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@throwbackui/react/select";
import { Slider } from "@throwbackui/react/slider";
import { toast } from "@throwbackui/react/toast";

const guests = ["1 guest", "2 guests", "3 guests", "4 guests"];

export function Stay() {
  const [price, setPrice] = useState<readonly number[]>([80, 240]);

  return (
    <Form
      aria-label="Find a place to stay"
      className="flex h-full flex-col justify-between gap-6"
      onFormSubmit={() => toast.add({ title: "This is a demo", description: "There are no real listings to search." })}
    >
      <FieldGroup>
        <Field name="nights">
          <FieldLabel>Dates</FieldLabel>
          <DatePicker mode="range" required min={1} />
          <FieldError match="valueMissing">Select your dates.</FieldError>
          <FieldError match="customError" />
        </Field>
        <Field name="guests">
          <FieldTitle>Guests</FieldTitle>
          <Select defaultValue="2 guests">
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {guests.map((guest) => (
                <SelectItem key={guest} value={guest}>
                  {guest}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field name="price">
          <div className="flex justify-between gap-3">
            <FieldTitle>Price per night</FieldTitle>
            <span className="text-tb-ink-muted tabular-nums">
              ${price[0]} to ${price[1]}
            </span>
          </div>
          <Slider
            min={20}
            max={400}
            step={10}
            value={price}
            onValueChange={setPrice}
            thumbLabels={["Lowest price", "Highest price"]}
          />
        </Field>
        <Field name="pet" orientation="horizontal">
          <Checkbox />
          <FieldLabel className="font-normal">I’m bringing a pet</FieldLabel>
        </Field>
      </FieldGroup>
      <Button type="submit">Find stays</Button>
    </Form>
  );
}
