import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Tile } from "./tile";

afterEach(cleanup);

test("is a button by default, and does not submit forms", () => {
  render(<Tile>Theme</Tile>);
  expect(screen.getByRole("button", { name: "Theme" }).getAttribute("type")).toBe("button");
});

test("becomes a real link", () => {
  render(<Tile render={<a href="/docs" />}>Docs</Tile>);
  const link = screen.getByRole("link", { name: "Docs" });
  expect(link.getAttribute("href")).toBe("/docs");
  expect(link.hasAttribute("type")).toBe(false);
});

test("a disabled link is inert, and a disabled button is disabled", () => {
  render(
    <>
      <Tile disabled render={<a href="/docs" />}>
        Docs
      </Tile>
      <Tile disabled>Theme</Tile>
    </>,
  );
  const link = screen.getByText("Docs");
  expect(link.hasAttribute("inert")).toBe(true);
  expect(link.hasAttribute("disabled")).toBe(false);
  expect(screen.getByText("Theme").hasAttribute("disabled")).toBe(true);
});

test("does not submit forms when it is given its own button", () => {
  render(<Tile render={<button />}>Theme</Tile>);
  expect(screen.getByRole("button", { name: "Theme" }).getAttribute("type")).toBe("button");
});
