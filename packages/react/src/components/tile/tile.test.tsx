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
