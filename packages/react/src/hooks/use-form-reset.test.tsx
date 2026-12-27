import type { ReactNode } from "react";
import { act, cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { Checkbox, CheckboxGroup } from "../components/checkbox/checkbox";
import { Combobox, ComboboxInput } from "../components/combobox/combobox";
import { Field, FieldError, FieldLabel } from "../components/field/field";
import { InputOTP, InputOTPSlot } from "../components/input-otp/input-otp";
import { NumberField, NumberFieldInput } from "../components/number-field/number-field";
import { RadioGroup, RadioGroupItem } from "../components/radio-group/radio-group";
import { SegmentedControl, SegmentedControlItem } from "../components/segmented-control/segmented-control";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/select/select";
import { Slider } from "../components/slider/slider";
import { Switch } from "../components/switch/switch";

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const setup = (children: ReactNode, props: React.ComponentProps<"form"> = {}) => {
  const { container } = render(<form {...props}>{children}</form>);
  const form = container.querySelector("form")!;
  return {
    sent: () => [...new FormData(form)].map((entry) => entry.join("=")).join("&"),
    reset: () =>
      act(async () => {
        form.reset();
        await new Promise((done) => setTimeout(done, 5));
      }),
  };
};

const all = (
  <>
    <Checkbox name="terms" aria-label="Terms" />
    <CheckboxGroup defaultValue={["mon"]}>
      <Checkbox name="days" value="mon" aria-label="Monday" />
      <Checkbox name="days" value="tue" aria-label="Tuesday" />
    </CheckboxGroup>
    <Switch name="sync" defaultChecked aria-label="Sync" />
    <RadioGroup name="plan" defaultValue="solo">
      <RadioGroupItem value="solo" aria-label="Solo" />
      <RadioGroupItem value="team" aria-label="Team" />
    </RadioGroup>
    <SegmentedControl name="size" defaultValue="s" aria-label="Size">
      <SegmentedControlItem value="s">S</SegmentedControlItem>
      <SegmentedControlItem value="m">M</SegmentedControlItem>
    </SegmentedControl>
    <Select name="fruit" defaultValue="apple">
      <SelectTrigger aria-label="Fruit">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">apple</SelectItem>
        <SelectItem value="pear">pear</SelectItem>
      </SelectContent>
    </Select>
    <Slider name="volume" defaultValue={40} aria-label="Volume" />
  </>
);

// jsdom has no layout, so Base UI keeps the handle hidden.
const slider = () => screen.getByRole<HTMLInputElement>("slider", { hidden: true });

const shown = () =>
  [
    ...screen.getAllByRole("checkbox"),
    ...screen.getAllByRole("switch"),
    ...screen.getAllByRole("radio"),
  ]
    .filter((control) => control.getAttribute("aria-checked") === "true")
    .map((control) => control.getAttribute("aria-label") ?? control.textContent)
    .concat(screen.getByRole("combobox").textContent, slider().value);

test("a reset puts every control back, both what it shows and what it sends", async () => {
  const user = userEvent.setup();
  const { sent, reset } = setup(all);
  const [before, first] = [sent(), shown()];
  expect(first).toEqual(["Monday", "Sync", "Solo", "S", "apple", "40"]);

  for (const name of ["Terms", "Tuesday"]) await user.click(screen.getByRole("checkbox", { name }));
  await user.click(screen.getByRole("switch"));
  await user.click(screen.getByRole("radio", { name: "Team" }));
  await user.click(screen.getByRole("radio", { name: "M" }));
  await user.click(screen.getByRole("combobox"));
  await user.click(await screen.findByRole("option", { name: "pear" }));
  act(() => slider().focus());
  await user.keyboard("{ArrowRight}");
  expect(shown()).toEqual(["Terms", "Monday", "Tuesday", "Team", "M", "pear", "41"]);
  expect(sent()).not.toBe(before);

  await reset();
  expect(shown()).toEqual(first);
  expect(sent()).toBe(before);
});

test("a reset puts typed numbers and codes back", async () => {
  const user = userEvent.setup();
  const { sent, reset } = setup(
    <>
      <NumberField name="seats" defaultValue={2}>
        <NumberFieldInput aria-label="Seats" />
      </NumberField>
      <InputOTP name="code" maxLength={2} aria-label="Code">
        <InputOTPSlot />
        <InputOTPSlot />
      </InputOTP>
    </>,
  );
  const before = sent();
  const boxes = () => screen.getAllByRole<HTMLInputElement>("textbox").map((box) => box.value);
  await user.type(screen.getByLabelText("Seats"), "5");
  await user.type(screen.getByRole("textbox", { name: "Code" }), "73");
  expect(boxes()).toEqual(["25", "7", "3"]);
  expect(sent()).toContain("seats=25");
  expect(sent()).toContain("code=73");
  await reset();
  expect(boxes()).toEqual(["2", "", ""]);
  expect(sent()).toBe(before);
});

test("a reset that the page calls off changes nothing", async () => {
  const user = userEvent.setup();
  const { reset } = setup(<Checkbox aria-label="Terms" />, { onReset: (event) => event.preventDefault() });
  await user.click(screen.getByRole("checkbox"));
  await reset();
  expect(screen.getByRole("checkbox").getAttribute("aria-checked")).toBe("true");
});

test("a reset takes the error of a Field away", async () => {
  const user = userEvent.setup();
  const { reset } = setup(
    <Field name="terms" validationMode="onBlur" validate={(checked) => (checked ? null : "Agree first.")}>
      <FieldLabel>Terms</FieldLabel>
      <Checkbox />
      <FieldError />
    </Field>,
  );
  await user.click(screen.getByRole("checkbox"));
  await user.click(screen.getByRole("checkbox"));
  await user.tab();
  expect(await screen.findByText("Agree first.")).toBeTruthy();
  await reset();
  expect(screen.queryByText("Agree first.")).toBe(null);
});

test("refs still work, and are cleaned up", () => {
  const object = { current: null as HTMLElement | null };
  const clean = vi.fn();
  const { unmount } = render(
    <>
      <Checkbox ref={object} aria-label="Terms" />
      <Switch ref={() => clean} aria-label="Sync" />
    </>,
  );
  expect(object.current?.getAttribute("role")).toBe("checkbox");
  unmount();
  expect(object.current).toBe(null);
  expect(clean).toHaveBeenCalledOnce();
});

test("a reset puts a Combobox back", async () => {
  const user = userEvent.setup();
  const { sent, reset } = setup(
    <Combobox name="city" items={["Lima", "Oslo"]} defaultValue="Lima">
      <ComboboxInput aria-label="City" showClear />
    </Combobox>,
  );
  const input = () => screen.getByRole<HTMLInputElement>("combobox").value;
  expect([input(), sent()]).toEqual(["Lima", "city=Lima"]);
  await user.click(screen.getByRole("button", { name: "Clear" }));
  expect(input()).toBe("");
  await reset();
  expect([input(), sent()]).toEqual(["Lima", "city=Lima"]);
});

test.each([
  ["checkbox", "[role=checkbox]", 0, <Checkbox name="a" aria-label="A" />],
  ["switch", "[role=switch]", 0, <Switch name="a" aria-label="A" />],
  ["radio", "[role=radio]", 1, <RadioGroup name="a" defaultValue="x"><RadioGroupItem value="x" aria-label="X" /><RadioGroupItem value="y" aria-label="A" /></RadioGroup>],
  ["segmented control", "[role=radio]", 1, <SegmentedControl name="a" defaultValue="x"><SegmentedControlItem value="x">X</SegmentedControlItem><SegmentedControlItem value="y">A</SegmentedControlItem></SegmentedControl>],
  ["slider", "[type=range]", 0, <Slider name="a" defaultValue={40} aria-label="A" />],
  ["select", "[role=combobox]", 0, <Select name="a"><SelectTrigger aria-label="A"><SelectValue /></SelectTrigger></Select>],
  ["number field", "[data-slot=number-field-input]", 0, <NumberField name="a"><NumberFieldInput aria-label="A" /></NumberField>],
  ["input otp", "[data-slot=input-otp-slot]", 0, <InputOTP name="a" maxLength={2} aria-label="B"><InputOTPSlot /><InputOTPSlot aria-label="A" /></InputOTP>],
  ["combobox", "[role=combobox]", 0, <Combobox name="a" items={["x"]}><ComboboxInput aria-label="A" /></Combobox>],
])("a reset keeps the focus on a %s", async (_, at, index, control) => {
  const { reset } = setup(<><input aria-label="Other" />{control}</>);
  const find = () => document.querySelectorAll<HTMLElement>(at)[index]!;
  const before = find();
  act(() => before.focus());
  expect(document.activeElement).toBe(before);
  await reset();
  expect(before.isConnected).toBe(false);
  expect(document.activeElement).toBe(find());
});

test("a reset leaves the focus where it is when that is somewhere else", async () => {
  const { reset } = setup(<><input aria-label="Other" /><Checkbox name="a" aria-label="A" /></>);
  act(() => screen.getByLabelText("Other").focus());
  await reset();
  expect(document.activeElement).toBe(screen.getByLabelText("Other"));
});

test("a control outside the form is reset with it", async () => {
  render(
    <>
      <form id="far" />
      <Checkbox form="far" name="a" aria-label="A" />
      <Switch form="far" name="b" aria-label="B" />
      <RadioGroup form="far" name="c" defaultValue="x">
        <RadioGroupItem value="x" aria-label="X" />
        <RadioGroupItem value="y" aria-label="Y" />
      </RadioGroup>
      <Slider form="far" name="d" defaultValue={40} aria-label="D" />
    </>,
  );
  const form = document.querySelector("form")!;
  const sent = () => [...new FormData(form)].map((entry) => entry.join("=")).join("&");
  const before = sent();
  const user = userEvent.setup();
  for (const [role, name] of [["checkbox", "A"], ["switch", "B"], ["radio", "Y"]] as const) {
    await user.click(screen.getByRole(role, { name }));
  }
  expect(sent()).not.toBe(before);
  await act(async () => {
    form.reset();
    await new Promise((done) => setTimeout(done, 5));
  });
  expect(sent()).toBe(before);
});
