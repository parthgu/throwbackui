import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import {
  ContextMenu,
  ContextMenuTrigger,
} from "../context-menu/context-menu";
import {
  Menubar,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarShortcut,
  MenubarTrigger,
} from "./menubar";

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} });
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("every part has its own slot, to style it from outside", () => {
  render(
    <Menubar variant="flat">
      <MenubarMenu open>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarLabel>Notes</MenubarLabel>
            <MenubarItem variant="destructive">
              Delete<MenubarShortcut>⌫</MenubarShortcut>
            </MenubarItem>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>,
  );
  for (const slot of ["menubar", "menubar-trigger", "menubar-content", "menubar-group", "menubar-label", "menubar-item", "menubar-shortcut"]) {
    expect(document.querySelectorAll(`[data-slot=${slot}]`), slot).toHaveLength(1);
  }
  expect(document.querySelector("[data-slot^=dropdown-menu]")).toBeNull();
  expect(screen.getByRole("menubar", { hidden: true }).className).not.toContain("tb-glass");
  expect(document.querySelector<HTMLElement>("[data-slot=menubar-item]")!.dataset.variant).toBe("destructive");
});

test("the area of a context menu keeps its own classes", () => {
  render(
    <ContextMenu>
      <ContextMenuTrigger className="p-4">Photo</ContextMenuTrigger>
    </ContextMenu>,
  );
  expect(screen.getByText("Photo").className).toMatch(/select-none.* p-4/);
});
