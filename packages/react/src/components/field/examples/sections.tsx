"use client";

import { Checkbox } from "@throwbackui/react/checkbox";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@throwbackui/react/field";
import { Input } from "@throwbackui/react/input";

export default function FieldSections() {
  return (
    <FieldGroup className="max-w-sm">
      <FieldSet>
        <FieldLegend>Delivery address</FieldLegend>
        <FieldDescription>We ship on weekdays.</FieldDescription>
        <Field name="street">
          <FieldLabel>Street and number</FieldLabel>
          <Input autoComplete="street-address" />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field name="postcode">
            <FieldLabel>Postcode</FieldLabel>
            <Input autoComplete="postal-code" />
          </Field>
          <Field name="city">
            <FieldLabel>City</FieldLabel>
            <Input autoComplete="address-level2" />
          </Field>
        </div>
      </FieldSet>
      <FieldSeparator />
      <FieldSet>
        <FieldLegend>Invoice</FieldLegend>
        <Field name="same-address" orientation="horizontal">
          <Checkbox defaultChecked />
          <FieldLabel className="font-normal">Use the delivery address</FieldLabel>
        </Field>
      </FieldSet>
    </FieldGroup>
  );
}
