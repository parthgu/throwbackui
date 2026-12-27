import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { Dialog, DialogContent, DialogFooter, DialogTitle } from "./dialog";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("the close button in the corner can be left out", () => {
  const { rerender } = render(
    <Dialog open>
      <DialogContent>
        <DialogTitle>Rename</DialogTitle>
      </DialogContent>
    </Dialog>,
  );
  expect(screen.getByRole("button", { name: "Close" })).toBeTruthy();
  rerender(
    <Dialog open>
      <DialogContent showCloseButton={false}>
        <DialogTitle>Rename</DialogTitle>
      </DialogContent>
    </Dialog>,
  );
  expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
});

test("the footer can add a Close button after its own", () => {
  render(
    <Dialog open>
      <DialogContent showCloseButton={false}>
        <DialogTitle>Details</DialogTitle>
        <DialogFooter showCloseButton>
          <button type="button">Print</button>
        </DialogFooter>
      </DialogContent>
    </Dialog>,
  );
  expect(screen.getAllByRole("button").map((button) => button.textContent)).toEqual(["Print", "Close"]);
});

test("fits the part of the page that the keyboard leaves free, but ignores zoom", () => {
  const visible = Object.assign(new EventTarget(), { scale: 1, offsetTop: 0, height: 800 });
  vi.stubGlobal("visualViewport", visible);
  render(
    <Dialog open>
      <DialogContent>
        <DialogTitle>Rename</DialogTitle>
      </DialogContent>
    </Dialog>,
  );
  const area = document.querySelector<HTMLElement>("[data-slot=dialog-viewport]")!;
  const height = () => area.style.getPropertyValue("--tb-visible-height");
  expect(height()).toBe("800px");

  Object.assign(visible, { height: 420, offsetTop: 30 });
  visible.dispatchEvent(new Event("resize"));
  expect(height()).toBe("420px");
  expect(area.style.getPropertyValue("--tb-visible-top")).toBe("30px");

  Object.assign(visible, { height: 200, scale: 2 });
  visible.dispatchEvent(new Event("resize"));
  expect(height()).toBe("420px");
});

test("has an overlay only while it is modal", () => {
  const example = (modal?: boolean) => (
    <Dialog open modal={modal}>
      <DialogContent closeLabel="Schließen">
        <DialogTitle>Rename</DialogTitle>
      </DialogContent>
    </Dialog>
  );
  const overlay = () => document.querySelector("[data-slot=dialog-overlay]");
  const { rerender } = render(example());
  expect(overlay()).toBeTruthy();
  expect(screen.getByRole("button", { name: "Schließen" })).toBeTruthy();
  rerender(example(false));
  expect(overlay()).toBeNull();
});
