import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { Drawer, DrawerContent, DrawerTitle } from "./drawer";

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} });
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const slot = (name: string) => document.querySelector(`[data-slot=${name}]`);
const content = (
  <DrawerContent>
    <DrawerTitle>Cart</DrawerTitle>
  </DrawerContent>
);

test("has an overlay, and a handle when asked for", () => {
  render(<Drawer defaultOpen>{content}</Drawer>);
  expect(screen.getByRole("dialog", { name: "Cart" }).dataset.swipeAxis).toBe("y");
  expect(slot("drawer-overlay")).toBeTruthy();
  expect(slot("drawer-swipe-handle")).toBeNull();
  cleanup();
  render(<Drawer defaultOpen showSwipeHandle swipeDirection="left">{content}</Drawer>);
  expect(screen.getByRole("dialog").dataset.swipeAxis).toBe("x");
  expect(slot("drawer-swipe-handle")).toBeTruthy();
});

test("has no overlay when the page stays usable", () => {
  render(<Drawer defaultOpen modal={false}>{content}</Drawer>);
  expect(screen.getByRole("dialog")).toBeTruthy();
  expect(slot("drawer-overlay")).toBeNull();
});
