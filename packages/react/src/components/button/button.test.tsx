import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";
import { Button } from "./button";

afterEach(cleanup);

test("runs its action on click, Enter and Space", async () => {
  const onClick = vi.fn();
  render(<Button onClick={onClick}>Save</Button>);
  const button = screen.getByRole("button", { name: "Save" });
  await userEvent.click(button);
  await userEvent.keyboard("{Enter} ");
  expect(onClick).toHaveBeenCalledTimes(3);
});

test("ignores clicks while loading, and keeps focus", async () => {
  const onClick = vi.fn();
  const { rerender } = render(<Button onClick={onClick}>Save</Button>);
  const button = screen.getByRole("button", { name: "Save" });
  button.focus();
  rerender(<Button loading onClick={onClick}>Save</Button>);
  await userEvent.click(button);
  expect(onClick).not.toHaveBeenCalled();
  expect(document.activeElement).toBe(button);
  expect(button.getAttribute("aria-busy")).toBe("true");
});

test("leaves the label to the part it is rendered by", () => {
  // In a server component, `render={<Button />}` arrives already rendered, so an empty
  // `children` here would win over the label.
  expect(Button({})!.props).not.toHaveProperty("children");
});

test("lets className override the size", () => {
  render(<Button className="h-14">Save</Button>);
  const { className } = screen.getByRole("button");
  expect(className).toContain("h-14");
  expect(className).not.toContain("h-10");
});

test("leaves its content out when it has none, so a trigger can bring its own", () => {
  // In a Server Component, `render={<Button />}` is worked out before the trigger adds its text.
  expect("children" in Button({ variant: "secondary" }).props).toBe(false);
  render(<Button loading />);
  expect(screen.getByRole("button").querySelector("svg")).toBeTruthy();
});
