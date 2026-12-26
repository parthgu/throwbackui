import * as React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { Field, FieldDescription, FieldTitle } from "../field/field";
import { SegmentedControl, SegmentedControlItem } from "./segmented-control";

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("still places its thumb when it is given a ref", () => {
  const ref = React.createRef<HTMLDivElement>();
  render(
    <SegmentedControl ref={ref} aria-label="Range" defaultValue="week">
      <SegmentedControlItem value="day">Day</SegmentedControlItem>
      <SegmentedControlItem value="week">Week</SegmentedControlItem>
    </SegmentedControl>,
  );
  expect(ref.current).toBe(screen.getByRole("radiogroup"));
  expect(ref.current!.hasAttribute("data-thumb")).toBe(true);
});

test("in a Field, the group gets the name and every option keeps its own", () => {
  render(
    <Field name="size">
      <FieldTitle>Size</FieldTitle>
      <SegmentedControl defaultValue="s">
        <SegmentedControlItem value="s">Small</SegmentedControlItem>
        <SegmentedControlItem value="l" aria-describedby="own">Large</SegmentedControlItem>
      </SegmentedControl>
      <FieldDescription>It can’t be changed later.</FieldDescription>
    </Field>,
  );
  const group = screen.getByRole("radiogroup", { name: "Size" });
  expect(group.getAttribute("aria-describedby")).toBe(screen.getByText(/changed later/).id);
  expect(screen.getByRole("radio", { name: "Small" }).hasAttribute("aria-describedby")).toBe(false);
  expect(screen.getByRole("radio", { name: "Large" }).getAttribute("aria-describedby")).toBe("own");
});
