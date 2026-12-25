import * as React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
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
