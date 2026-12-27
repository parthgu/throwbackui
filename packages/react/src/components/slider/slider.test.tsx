import type { ComponentProps } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { Field } from "@base-ui/react/field";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { Slider } from "./slider";

const error = vi.spyOn(console, "error").mockImplementation(() => {});
beforeEach(() => error.mockClear());
afterEach(cleanup);

// The handles are hidden until they have been measured, which never happens here.
const names = () => screen.getAllByRole("slider", { hidden: true }).map((handle) => handle.getAttribute("aria-label"));
const later = () => new Promise((resolve) => setTimeout(resolve, 20));

test("has one handle for a number or for no value, and one for each number in a list", () => {
  const count = (props: ComponentProps<typeof Slider>) => {
    render(<Slider aria-label="Volume" {...props} />);
    const { length } = screen.getAllByRole("slider", { hidden: true });
    cleanup();
    return length;
  };
  expect(count({})).toBe(1);
  expect(count({ defaultValue: 30 })).toBe(1);
  expect(count({ value: [30] })).toBe(1);
  expect(count({ defaultValue: [10, 20, 70] })).toBe(3);
});

test("puts aria-label on the handle itself", () => {
  render(<Slider aria-label="Volume" defaultValue={30} />);
  expect(names()).toEqual(["Volume"]);
  expect(screen.getByRole("group").hasAttribute("aria-label")).toBe(false);
});

test("names each handle of a range, inside a group with its own name", () => {
  render(<Slider aria-label="Price" thumbLabels={["Lowest price", "Highest price"]} defaultValue={[10, 40]} />);
  expect(names()).toEqual(["Lowest price", "Highest price"]);
  expect(screen.getByRole("group", { name: "Price" })).toBeTruthy();
});

test("falls back to aria-label for a handle with no name of its own", () => {
  render(<Slider aria-label="Price" defaultValue={[10, 40]} />);
  expect(names()).toEqual(["Price", "Price"]);
});

test("reports a handle with no name", async () => {
  render(<Slider defaultValue={30} />);
  await later();
  expect(error).toHaveBeenCalledTimes(1);
  expect(error.mock.calls[0]![0]).toContain("Slider: the handle has no name");
});

test("does not report a name from aria-label, aria-labelledby or a Field", async () => {
  render(
    <>
      <Slider aria-label="Volume" />
      <span id="zoom">Zoom</span>
      <Slider aria-labelledby="zoom" />
      <Field.Root>
        <Field.Label>Brightness</Field.Label>
        <Slider />
      </Field.Root>
      <Field.Root>
        <Field.Label>Price</Field.Label>
        <Slider defaultValue={[1, 2]} />
      </Field.Root>
    </>,
  );
  await later();
  expect(error).not.toHaveBeenCalled();
});

test("a width of your own replaces the full width", () => {
  const { container } = render(<Slider aria-label="Volume" className="w-48" />);
  expect(container.firstElementChild!.classList).toContain("w-48");
  expect(container.firstElementChild!.classList).not.toContain("w-full");
});
