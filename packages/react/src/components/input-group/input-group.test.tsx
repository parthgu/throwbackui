import { createPortal } from "react-dom";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test } from "vitest";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "./input-group";

afterEach(cleanup);

test("pressing an addon focuses the text, except on something that can be pressed itself", async () => {
  render(
    <InputGroup>
      <InputGroupInput aria-label="Search" />
      <InputGroupAddon align="inline-end">
        <span>24 orders</span>
        <a href="#help">Help</a>
        <InputGroupButton>Clear</InputGroupButton>
        {createPortal(<div>In a menu</div>, document.body)}
      </InputGroupAddon>
    </InputGroup>,
  );
  const input = screen.getByRole("textbox");
  for (const [text, focuses] of [
    ["24 orders", true],
    ["Help", false],
    ["Clear", false],
    ["In a menu", false],
  ] as const) {
    input.blur();
    await userEvent.click(screen.getByText(text));
    expect(document.activeElement === input, text).toBe(focuses);
  }
});

test("a handler can keep the focus where it is", async () => {
  render(
    <InputGroup>
      <InputGroupAddon onClick={(event) => event.preventDefault()}>USD</InputGroupAddon>
      <InputGroupInput />
    </InputGroup>,
  );
  await userEvent.click(screen.getByText("USD"));
  expect(document.activeElement).toBe(document.body);
});

test("a button doesn't submit the form unless it says so", () => {
  render(<InputGroupButton>Clear</InputGroupButton>);
  expect(screen.getByRole("button").getAttribute("type")).toBe("button");
});
