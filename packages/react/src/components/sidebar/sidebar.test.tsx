import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import {
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "./sidebar";

let phone = false;
beforeEach(() => {
  phone = false;
  document.cookie = "sidebar_state=; path=/; max-age=0";
  vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} });
  vi.stubGlobal("matchMedia", () => ({ matches: phone, addEventListener() {}, removeEventListener() {} }));
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function State() {
  const { state, openMobile } = useSidebar();
  return <output>{openMobile ? "drawer" : state}</output>;
}

const app = (props: React.ComponentProps<typeof SidebarProvider> = {}) => (
  <SidebarProvider {...props}>
    <Sidebar>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton render={<a href="#inbox" />} isActive>Inbox</SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton>Settings</SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
    <SidebarTrigger />
    <State />
    <input aria-label="Title" />
  </SidebarProvider>
);
const state = () => screen.getByRole("status", { hidden: true }).textContent;
const press = (target: Element, init: KeyboardEventInit = { ctrlKey: true }) => fireEvent.keyDown(target, { key: "b", ...init });

test("the button and the shortcut toggle it, and a cookie remembers it", () => {
  render(app());
  expect(state()).toBe("expanded");
  fireEvent.click(screen.getByRole("button", { name: "Toggle Sidebar" }));
  expect(state()).toBe("collapsed");
  expect(document.cookie).toContain("sidebar_state=false");
  press(screen.getByRole("textbox"));
  expect(state()).toBe("expanded");
  expect(document.cookie).toContain("sidebar_state=true");
  press(document.body, { metaKey: true });
  expect(state()).toBe("collapsed");
  press(document.body, {});
  expect(state()).toBe("collapsed");
});

test("the shortcut is left to a rich text editor", () => {
  render(app());
  const editor = screen.getByRole("textbox");
  Object.defineProperty(editor, "isContentEditable", { value: true });
  expect(press(editor)).toBe(true);
  expect(state()).toBe("expanded");
});

test("can be controlled", () => {
  const onOpenChange = vi.fn();
  render(app({ open: false, onOpenChange }));
  fireEvent.click(screen.getByRole("button", { name: "Toggle Sidebar" }));
  expect(onOpenChange).toHaveBeenCalledWith(true);
  expect(state()).toBe("collapsed");
});

test("on a phone it is a dialog, and a link closes it", () => {
  phone = true;
  render(app());
  expect(screen.queryByRole("dialog")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Toggle Sidebar" }));
  expect(screen.getByRole("dialog", { name: "Sidebar" })).toBeTruthy();
  expect(document.cookie).not.toContain("sidebar_state");
  fireEvent.click(screen.getByRole("button", { name: "Settings" }));
  expect(state()).toBe("drawer");
  fireEvent.click(screen.getByRole("link", { name: "Inbox" }));
  expect(state()).toBe("expanded");
});

test("marks the open page", () => {
  render(app());
  expect(screen.getByRole("link", { name: "Inbox" }).getAttribute("aria-current")).toBe("page");
  expect(screen.getByRole("button", { name: "Settings" }).hasAttribute("aria-current")).toBe(false);
});

test("loading rows are the same on the server and in the browser", () => {
  const rows = <><SidebarMenuSkeleton /><SidebarMenuSkeleton showIcon /></>;
  expect(renderToString(rows)).toBe(renderToString(rows));
  expect(renderToString(rows)).toMatch(/width:\d+%/);
});

test("useSidebar needs the provider", () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  expect(() => render(<State />)).toThrow("SidebarProvider");
  vi.restoreAllMocks();
});
