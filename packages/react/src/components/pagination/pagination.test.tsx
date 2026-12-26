import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { PaginationLink, PaginationNext } from "./pagination";

afterEach(cleanup);

test("a link has no other role, and the open page is marked and blue", () => {
  render(
    <>
      <PaginationLink href="?page=1">1</PaginationLink>
      <PaginationLink href="?page=2" isActive>2</PaginationLink>
    </>,
  );
  const [one, two] = [screen.getByText("1"), screen.getByText("2")];
  expect(one.hasAttribute("role")).toBe(false);
  expect(one.hasAttribute("aria-current")).toBe(false);
  expect(two.getAttribute("aria-current")).toBe("page");
  expect(two.className).toContain("tb-gel");
});

test("a link without an address is disabled, and can still have focus", () => {
  render(<PaginationNext />);
  const next = screen.getByRole("link", { name: "Go to next page" });
  expect(next.getAttribute("aria-disabled")).toBe("true");
  expect(next.tabIndex).toBe(0);
});

test("takes the link of a router, and another label", () => {
  render(<PaginationNext text="Older" aria-label="Older orders" render={<a href="/orders" data-router />} />);
  const next = screen.getByRole("link", { name: "Older orders" });
  expect(next.dataset.router).toBeTruthy();
  expect(next.textContent).toBe("Older");
  expect(next.hasAttribute("aria-disabled")).toBe(false);
});
