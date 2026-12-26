import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";
import { Toggle } from "./toggle";

afterEach(cleanup);

test("stays pressed until it is pressed again", async () => {
  const onPressedChange = vi.fn();
  render(<Toggle onPressedChange={onPressedChange}>Pin</Toggle>);
  const toggle = screen.getByRole("button", { name: "Pin", pressed: false });
  await userEvent.click(toggle);
  expect(toggle.getAttribute("aria-pressed")).toBe("true");
  await userEvent.click(toggle);
  expect(toggle.getAttribute("aria-pressed")).toBe("false");
  expect(onPressedChange.mock.calls.map(([pressed]) => pressed)).toEqual([true, false]);
});

test("classes override the built-in ones", () => {
  render(<Toggle size="sm" className="h-6">Pin</Toggle>);
  const { className } = screen.getByRole("button");
  expect(className).toContain("h-6");
  expect(className).not.toContain("h-8");
});
