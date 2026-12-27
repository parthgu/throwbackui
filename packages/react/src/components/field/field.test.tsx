import type * as React from "react";
import { Form } from "@base-ui/react/form";
import { Slider } from "@base-ui/react/slider";
import { Switch } from "@base-ui/react/switch";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test } from "vitest";
import { Checkbox, CheckboxGroup } from "../checkbox/checkbox";
import { Input } from "../input/input";
import { RadioGroup, RadioGroupItem } from "../radio-group/radio-group";
import { Textarea } from "../textarea/textarea";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "./field";

afterEach(cleanup);

/** The text a control is described by, which is what screen readers add after its name. */
const describedBy = (element: Element) =>
  (element.getAttribute("aria-describedby") ?? "")
    .split(" ")
    .filter(Boolean)
    .map((id) => document.getElementById(id)?.textContent);

test.each<[string, React.ReactNode, string]>([
  ["Input", <Input />, "textbox"],
  ["Textarea", <Textarea />, "textbox"],
  ["Checkbox", <Checkbox />, "checkbox"],
  ["Switch", <Switch.Root />, "switch"],
  ["Slider", <Slider.Root><Slider.Control><Slider.Thumb /></Slider.Control></Slider.Root>, "slider"],
])("links the label, help text and error to %s without ids", (_, control, role) => {
  render(
    <Field name="thing" invalid>
      <FieldLabel>Name</FieldLabel>
      {control}
      <FieldDescription>Help</FieldDescription>
      <FieldError>Wrong</FieldError>
    </Field>,
  );
  const element = screen.getByRole(role, { name: "Name" });
  expect(describedBy(element)).toEqual(["Help", "Wrong"]);
  expect(element.getAttribute("aria-invalid")).toBe("true");
});

test("works the way shadcn/ui is used, with ids and data attributes", async () => {
  render(
    <Field data-invalid={true}>
      <FieldLabel htmlFor="email">Email</FieldLabel>
      <Input id="email" aria-invalid />
      <FieldError errors={[{ message: "Too short" }, undefined, { message: "Too short" }]} />
    </Field>,
  );
  const input = screen.getByRole("textbox", { name: "Email" });
  expect(input.id).toBe("email");
  expect(describedBy(input)).toEqual(["Too short"]);
  await userEvent.click(screen.getByText("Email"));
  expect(document.activeElement).toBe(input);
});

test("reads data-invalid and data-disabled as flags", () => {
  const { rerender } = render(
    <Field data-invalid={false} data-disabled={false}>
      <Input aria-label="Email" />
    </Field>,
  );
  const input = screen.getByRole<HTMLInputElement>("textbox");
  expect(input.hasAttribute("aria-invalid")).toBe(false);
  expect(input.disabled).toBe(false);
  rerender(
    <Field data-invalid="true" data-disabled>
      <Input aria-label="Email" />
    </Field>,
  );
  expect(input.closest("[data-slot=field]")!.hasAttribute("data-invalid")).toBe(true);
  expect(input.disabled).toBe(true);
});

test("shows each different message once, as a list", () => {
  render(<FieldError errors={[{ message: "One" }, { message: "Two" }, { message: "One" }, {}]} />);
  expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual(["One", "Two"]);
});

test("an error outside a field is announced, and an empty one is not there", () => {
  const { rerender } = render(<FieldError>Wrong</FieldError>);
  expect(screen.getByRole("alert").textContent).toBe("Wrong");
  rerender(<FieldError errors={[]} />);
  expect(screen.queryByRole("alert")).toBeNull();
});

test("shows Base UI's message by itself, and children with match only for that check", async () => {
  render(
    <Form>
      <Field name="code" validate={(value) => (!value || value === "abc" ? null : "Not a known code")}>
        <FieldLabel>Code</FieldLabel>
        <Input required />
        <FieldError match="valueMissing">Write the code</FieldError>
        <FieldError match="customError" />
      </Field>
      <button type="submit">Send</button>
    </Form>,
  );
  expect(document.querySelector("[data-slot=field-error]")).toBeNull();
  await userEvent.click(screen.getByText("Send"));
  const input = screen.getByRole("textbox", { name: "Code" });
  expect(describedBy(input)).toEqual(["Write the code"]);
  expect(document.activeElement).toBe(input);
  await userEvent.type(input, "x");
  await userEvent.click(screen.getByText("Send"));
  expect(describedBy(input)).toEqual(["Not a known code"]);
});

test("a choice card names only its own control, and can be pressed anywhere", async () => {
  render(
    <Field name="plan">
      <FieldTitle>Plan</FieldTitle>
      <FieldDescription>Change it any time</FieldDescription>
      <RadioGroup>
        {["Solo", "Team"].map((plan) => (
          <FieldLabel key={plan}>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle>{plan}</FieldTitle>
                <FieldDescription>About {plan}</FieldDescription>
              </FieldContent>
              <RadioGroupItem value={plan} />
            </Field>
          </FieldLabel>
        ))}
      </RadioGroup>
    </Field>,
  );
  const group = screen.getByRole("radiogroup", { name: "Plan" });
  expect(describedBy(group)).toEqual(["Change it any time"]);
  const team = screen.getByRole("radio", { name: "Team" });
  expect(describedBy(team)).toEqual(["About Team"]);
  for (const text of ["Team", "About Solo", "Solo", "About Team"]) {
    await userEvent.click(screen.getByText(text));
    const chosen = screen.getByRole("radio", { checked: true });
    expect(chosen.getAttribute("aria-labelledby")).toBe(
      screen.getByRole("radio", { name: text.split(" ").at(-1)! }).getAttribute("aria-labelledby"),
    );
  }
});

test("pressing a card's title twice switches its checkbox twice", async () => {
  render(
    <FieldLabel>
      <Field>
        <Checkbox />
        <FieldTitle>Backup</FieldTitle>
      </Field>
    </FieldLabel>,
  );
  const box = screen.getByRole("checkbox", { name: "Backup" });
  await userEvent.click(screen.getByText("Backup"));
  expect(box.getAttribute("aria-checked")).toBe("true");
  await userEvent.dblClick(screen.getByText("Backup"));
  expect(box.getAttribute("aria-checked")).toBe("true");
});

test("fields inside a named field are choices, and share its name", () => {
  render(
    <form aria-label="Days">
      <Field name="days">
        <FieldTitle>Days</FieldTitle>
        <CheckboxGroup defaultValue={["mon", "tue"]}>
          {["mon", "tue", "wed"].map((day) => (
            <Field key={day}>
              <Checkbox value={day} />
              <FieldLabel>{day}</FieldLabel>
            </Field>
          ))}
        </CheckboxGroup>
      </Field>
    </form>,
  );
  const data = new FormData(screen.getByRole("form"));
  expect(data.getAll("days")).toEqual(["mon", "tue"]);
});

test("fields inside a field without a name stay separate", () => {
  render(
    <Field>
      <Field name="first" invalid>
        <FieldLabel>First</FieldLabel>
        <Input />
      </Field>
      <Field name="last">
        <FieldLabel>Last</FieldLabel>
        <Input />
      </Field>
      <FieldDescription>As in your passport</FieldDescription>
    </Field>,
  );
  const last = screen.getByRole("textbox", { name: "Last" });
  expect(last.hasAttribute("aria-invalid")).toBe(false);
  expect(describedBy(last)).toEqual(["As in your passport"]);
});

test("a legend names the set once, and a disabled set turns off what is inside", () => {
  render(
    <FieldSet disabled>
      <FieldLegend>Size</FieldLegend>
      <RadioGroup name="size">
        <Field>
          <RadioGroupItem value="s" />
          <FieldLabel>Small</FieldLabel>
        </Field>
      </RadioGroup>
    </FieldSet>,
  );
  expect(screen.getByRole("group", { name: "Size" })).toBeTruthy();
  expect(screen.getByRole("radiogroup").hasAttribute("aria-labelledby")).toBe(false);
  expect(screen.getByRole("radio", { name: "Small" }).getAttribute("aria-disabled")).toBe("true");
});

test("a choice in a named Field keeps what is meant for the Field off the page", () => {
  const { container } = render(
    <Field name="toppings">
      <Field validationMode="onBlur" validate={() => null} data-testid="choice">
        <Checkbox />
      </Field>
    </Field>,
  );
  expect(container.innerHTML).not.toMatch(/validat/i);
});
