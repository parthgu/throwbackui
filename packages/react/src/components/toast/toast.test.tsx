import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { createToastManager, toast, Toaster, useToastManager } from "./toast";

afterEach(() => {
  act(() => toast.close());
  cleanup();
});

const regions = () => screen.queryAllByRole("region", { name: "Notifications" });

test("shows a toast once, however many Toasters there are", async () => {
  render(
    <>
      <Toaster />
      <Toaster />
      <Toaster />
    </>,
  );
  expect(regions()).toHaveLength(1);
  act(() => void toast.add({ title: "Link copied" }));
  expect(await screen.findAllByText("Link copied")).toHaveLength(1);
});

test("the next Toaster takes over when the first one is removed", () => {
  const { rerender } = render([<Toaster key="one" />, <Toaster key="two" />]);
  rerender([<Toaster key="two" />]);
  expect(regions()).toHaveLength(1);
  act(() => void toast.add({ title: "Link copied" }));
  expect(screen.getAllByText("Link copied")).toHaveLength(1);
});

test("a Toaster around the app goes before one inside it", () => {
  function Count() {
    return <output>{useToastManager().toasts.length}</output>;
  }
  render(
    <Toaster>
      <Count />
      <Toaster />
    </Toaster>,
  );
  expect(regions()).toHaveLength(1);
  act(() => void toast.add({ title: "Link copied" }));
  expect(screen.getByRole("status").textContent).toBe("1");
  expect(screen.getAllByText("Link copied")).toHaveLength(1);
});

test("a manager of its own keeps its toasts apart", () => {
  const uploads = createToastManager();
  render(
    <>
      <Toaster />
      <Toaster toastManager={uploads} />
    </>,
  );
  expect(regions()).toHaveLength(2);
  act(() => void uploads.add({ title: "Uploaded" }));
  expect(screen.getAllByText("Uploaded")).toHaveLength(1);
});

test("only known types get an icon, and only actions get a button", () => {
  render(<Toaster />);
  act(() => void toast.add({ title: "Plain", type: "other" }));
  const plain = screen.getByRole("dialog", { name: "Plain" });
  expect(plain.querySelectorAll("svg")).toHaveLength(1); // The close button
  expect(plain.querySelectorAll("button")).toHaveLength(1);

  act(() => void toast.add({ title: "Saved", type: "success", actionProps: { children: "Undo" } }));
  const saved = screen.getByRole("dialog", { name: "Saved" });
  expect(saved.querySelectorAll("svg")).toHaveLength(2);
  expect(saved.querySelectorAll("button")).toHaveLength(2);
});
