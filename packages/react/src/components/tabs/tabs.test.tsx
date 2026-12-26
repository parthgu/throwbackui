import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

const scrollBy = vi.fn();
const scrollIntoView = vi.fn();

// jsdom has no layout. This is a list of 200 px that shows the first two of three 100 px tabs.
beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  const isTab = (el: Element) => el.getAttribute("role") === "tab";
  const at = (el: Element) =>
    isTab(el) ? [...el.parentElement!.querySelectorAll("[role=tab]")].indexOf(el) * 100 : 0;
  vi.spyOn(HTMLElement.prototype, "offsetLeft", "get").mockImplementation(function (this: HTMLElement) {
    return at(this);
  });
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(100);
  vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(32);
  vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(200);
  vi.spyOn(Element.prototype, "scrollWidth", "get").mockReturnValue(300);
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
    return new DOMRect(at(this), 0, isTab(this) ? 100 : 200, 32);
  });
  Element.prototype.scrollBy = scrollBy;
  Element.prototype.scrollIntoView = scrollIntoView;
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  scrollBy.mockClear();
  scrollIntoView.mockClear();
});

const tabs = (first: string) => (
  <Tabs defaultValue={first}>
    <TabsList aria-label="Month">
      <TabsTrigger value="may">May</TabsTrigger>
      <TabsTrigger value="june">June</TabsTrigger>
      <TabsTrigger value="july">July</TabsTrigger>
    </TabsList>
    <TabsContent value="july">Hot</TabsContent>
  </Tabs>
);

test("starts with the chosen tab in view, without moving the page", () => {
  render(tabs("july"));
  expect(scrollBy).toHaveBeenCalledExactlyOnceWith({ left: 140, behavior: "instant" });
  expect(scrollIntoView).not.toHaveBeenCalled();
});

test("leaves the list alone when the chosen tab is in view, and scrolls to the next choice", async () => {
  const { rerender } = render(tabs("may"));
  rerender(tabs("may"));
  // Only the 40 px that would show more of the previous tab, and there is none.
  expect(scrollBy.mock.calls.every(([{ left }]) => left <= 0)).toBe(true);
  scrollBy.mockClear();
  await userEvent.click(screen.getByRole("tab", { name: "July" }));
  expect(scrollBy).toHaveBeenLastCalledWith({ left: 140, behavior: "smooth" });
  expect(screen.getByRole("tabpanel").textContent).toBe("Hot");
});
