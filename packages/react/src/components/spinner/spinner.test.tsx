import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Spinner } from "./spinner";

afterEach(cleanup);

test("is a status called Loading, and the name can change", () => {
  const { rerender } = render(<Spinner />);
  expect(screen.getByRole("status", { name: "Loading" })).toBeTruthy();
  rerender(<Spinner aria-label="Loading invoices" />);
  expect(screen.getByRole("status", { name: "Loading invoices" })).toBeTruthy();
});

test("can be hidden from screen readers", () => {
  render(<Spinner aria-hidden="true" />);
  expect(screen.queryByRole("status")).toBeNull();
});

test("has no size class of its own, so a Button around it decides", () => {
  render(<Spinner />);
  expect(screen.getByRole("status").getAttribute("class")).not.toContain("size-");
});
