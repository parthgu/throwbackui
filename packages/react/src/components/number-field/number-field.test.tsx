import { createRef } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "./number-field";

afterEach(cleanup);

test("the buttons have names that can be translated, and icons that can be replaced", async () => {
  const onValueChange = vi.fn();
  render(
    <NumberField defaultValue={2} onValueChange={onValueChange}>
      <NumberFieldGroup>
        <NumberFieldDecrement aria-label="Weniger">less</NumberFieldDecrement>
        <NumberFieldInput />
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>,
  );
  expect(screen.getByRole("button", { name: "Weniger" }).textContent).toBe("less");
  await userEvent.click(screen.getByRole("button", { name: "Increase" }));
  expect(onValueChange.mock.lastCall![0]).toBe(3);
});

test("refs reach the input", () => {
  const object = createRef<HTMLInputElement>();
  render(
    <NumberField defaultValue={2}>
      <NumberFieldInput ref={object} />
    </NumberField>,
  );
  expect(object.current).toBe(screen.getByRole("textbox"));
});
