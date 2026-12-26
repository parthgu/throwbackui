import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "./input-otp";

afterEach(cleanup);

const setup = (props: Partial<React.ComponentProps<typeof InputOTP>> = {}) => {
  render(
    <InputOTP maxLength={3} aria-label="Code" {...props}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
    </InputOTP>,
  );
  return screen.getAllByRole<HTMLInputElement>("textbox");
};
const value = (slots: HTMLInputElement[]) => slots.map((slot) => slot.value).join("");

test("calls onChange and onComplete with only the code, as in shadcn/ui", async () => {
  const [onChange, onComplete] = [vi.fn(), vi.fn()];
  const slots = setup({ onChange, onComplete });
  await userEvent.type(slots[0]!, "1x23");
  expect(onChange.mock.calls).toEqual([["1"], ["12"], ["123"]]);
  expect(onComplete.mock.calls).toEqual([["123"]]);
});

test("a pattern decides which characters are kept, and which keyboard a phone shows", async () => {
  const slots = setup({ pattern: "^[a-c]+$" });
  await userEvent.type(slots[0]!, "a9zbc");
  expect(value(slots)).toBe("abc");
  expect(slots[0]!.inputMode).toBe("text");
  cleanup();
  expect(setup({ pattern: "^\\d+$" })[0]!.inputMode).toBe("numeric");
});

test("aria-label, aria-invalid and autoFocus on the whole input reach the slots", () => {
  const slots = setup({ "aria-invalid": true, autoFocus: true, defaultValue: "4" });
  expect(slots.map((slot) => slot.getAttribute("aria-label"))).toEqual([
    "Code",
    "Character 2 of 3",
    "Character 3 of 3",
  ]);
  expect(slots.every((slot) => slot.getAttribute("aria-invalid") === "true")).toBe(true);
  expect(document.activeElement).toBe(slots[1]);
});
