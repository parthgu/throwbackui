import { Field } from "@base-ui/react/field";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Checkbox, CheckboxGroup } from "./checkbox";

afterEach(cleanup);

test("a group's help text belongs to the group, and a checkbox keeps only its own", () => {
  render(
    <Field.Root name="days">
      <Field.Description id="group-help">Pick any</Field.Description>
      <CheckboxGroup>
        <Field.Item>
          <Checkbox value="mon" aria-label="Monday" />
          <Field.Description id="own-help">Before noon</Field.Description>
        </Field.Item>
        <Field.Item>
          <Checkbox value="tue" aria-label="Tuesday" />
        </Field.Item>
      </CheckboxGroup>
    </Field.Root>,
  );
  expect(screen.getByRole("group").getAttribute("aria-describedby")).toBe("group-help");
  expect(screen.getByRole("checkbox", { name: "Monday" }).getAttribute("aria-describedby")).toBe("own-help");
  expect(screen.getByRole("checkbox", { name: "Tuesday" }).hasAttribute("aria-describedby")).toBe(false);
});

test("a checkbox by itself keeps every description", () => {
  render(
    <Field.Root>
      <Checkbox aria-describedby="other" />
      <Field.Description id="help">Help</Field.Description>
    </Field.Root>,
  );
  expect(screen.getByRole("checkbox").getAttribute("aria-describedby")).toBe("other help");
});
