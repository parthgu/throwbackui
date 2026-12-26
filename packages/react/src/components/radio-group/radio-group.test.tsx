import { Field } from "@base-ui/react/field";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { RadioGroup, RadioGroupItem } from "./radio-group";

afterEach(cleanup);

test("a group's help text belongs to the group, and an item keeps only its own", () => {
  render(
    <Field.Root name="size">
      <Field.Description id="group-help">Pick one</Field.Description>
      <RadioGroup>
        <Field.Item>
          <RadioGroupItem value="s" aria-label="Small" />
          <Field.Description id="own-help">Up to 40 cm</Field.Description>
        </Field.Item>
        <Field.Item>
          <RadioGroupItem value="l" aria-label="Large" />
        </Field.Item>
      </RadioGroup>
    </Field.Root>,
  );
  expect(screen.getByRole("radiogroup").getAttribute("aria-describedby")).toBe("group-help");
  expect(screen.getByRole("radio", { name: "Small" }).getAttribute("aria-describedby")).toBe("own-help");
  expect(screen.getByRole("radio", { name: "Large" }).hasAttribute("aria-describedby")).toBe(false);
});
