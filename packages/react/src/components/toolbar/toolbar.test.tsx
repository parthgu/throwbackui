import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Toggle } from "../toggle/toggle";
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarInput } from "./toolbar";

afterEach(cleanup);

test("a button is a small ghost Button, and with render it takes the look of the other control", () => {
  render(
    <Toolbar>
      <ToolbarButton>Reply</ToolbarButton>
      <ToolbarButton render={<Toggle size="lg" />}>Pin</ToolbarButton>
    </Toolbar>,
  );
  const [reply, pin] = [screen.getByText("Reply"), screen.getByText("Pin")];
  expect(reply.dataset.slot).toBe("toolbar-button");
  expect(reply.className).toContain("h-8");
  expect(pin.dataset.slot).toBe("toggle");
  expect(pin.className).toContain("h-12");
  expect(pin.className).not.toContain("h-8");
  expect(pin.getAttribute("aria-pressed")).toBe("false");
});

test("a disabled group disables its buttons but lets them have focus", () => {
  render(
    <Toolbar>
      <ToolbarGroup disabled>
        <ToolbarButton>Reply</ToolbarButton>
      </ToolbarGroup>
    </Toolbar>,
  );
  const button = screen.getByRole<HTMLButtonElement>("button");
  expect(button.getAttribute("aria-disabled")).toBe("true");
  expect(button.disabled).toBe(false);
});

test("the input keeps its class and slot with render", () => {
  render(<Toolbar><ToolbarInput aria-label="Find" className="mine" render={<input />} /></Toolbar>);
  const { className, dataset } = screen.getByRole("textbox");
  expect([className, dataset.slot]).toEqual(["mine", "toolbar-input"]);
});
