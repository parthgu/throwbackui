import { createRef } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "./combobox";

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} });
  Element.prototype.scrollIntoView = () => {};
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const cities = ["Lima", "Lisbon", "Oslo"];
const list = (
  <ComboboxContent>
    <ComboboxList>
      {(city: string) => (
        <ComboboxItem key={city} value={city}>
          {city}
        </ComboboxItem>
      )}
    </ComboboxList>
  </ComboboxContent>
);

test("filters, picks and clears", async () => {
  const onValueChange = vi.fn();
  render(
    <Combobox items={cities} onValueChange={onValueChange}>
      <ComboboxInput aria-label="City" showClear />
      {list}
    </Combobox>,
  );
  expect(screen.queryByRole("button", { name: "Clear" })).toBeNull();
  await userEvent.type(screen.getByRole("combobox"), "li");
  expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual(["Lima", "Lisbon"]);
  await userEvent.click(screen.getByRole("option", { name: "Lisbon" }));
  expect(onValueChange.mock.lastCall![0]).toBe("Lisbon");
  await userEvent.click(screen.getByRole("button", { name: "Clear" }));
  expect(onValueChange.mock.lastCall![0]).toBeNull();
});

test("refs reach the inputs, next to the ones that keep early text", () => {
  const single = createRef<HTMLInputElement>();
  const several = createRef<HTMLInputElement>();
  render(
    <>
      <Combobox items={cities}>
        <ComboboxInput ref={single} aria-label="City" />
      </Combobox>
      <Combobox multiple items={cities}>
        <ComboboxChips>
          <ComboboxChipsInput ref={several} aria-label="Cities" />
        </ComboboxChips>
      </Combobox>
    </>,
  );
  expect(single.current).toBe(screen.getByRole("combobox", { name: "City" }));
  expect(several.current).toBe(screen.getByRole("combobox", { name: "Cities" }));
});

test("the trigger has the look of a field, unless it renders something else", () => {
  render(
    <Combobox items={cities} defaultValue="Oslo">
      <ComboboxTrigger>
        <ComboboxValue />
      </ComboboxTrigger>
      <ComboboxTrigger render={<button data-testid="own" />}>Change</ComboboxTrigger>
    </Combobox>,
  );
  expect(screen.getByText("Oslo").closest("button")!.className).toContain("border-tb-edge-strong");
  expect(screen.getByTestId("own").className).not.toContain("border-tb-edge-strong");
});

test("a chip can leave out its remove button", () => {
  render(
    <Combobox multiple items={cities} defaultValue={["Lima", "Oslo"]}>
      <ComboboxChips>
        <ComboboxChip>Lima</ComboboxChip>
        <ComboboxChip showRemove={false}>Oslo</ComboboxChip>
      </ComboboxChips>
    </Combobox>,
  );
  expect(screen.getAllByLabelText("Remove")).toHaveLength(1);
});
