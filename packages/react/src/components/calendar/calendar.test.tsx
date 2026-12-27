import { DirectionProvider } from "@base-ui/react/direction-provider";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test } from "vitest";
import { Calendar } from "./calendar";

afterEach(cleanup);

test.each([
  ["rtl", undefined, "17"],
  ["rtl", "ltr", "15"],
  ["ltr", undefined, "15"],
] as const)("in a %s provider with dir %s, ArrowLeft goes to day %s", async (direction, dir, day) => {
  const user = userEvent.setup();
  render(
    <DirectionProvider direction={direction}>
      <Calendar mode="single" dir={dir} selected={new Date(2026, 11, 16)} />
    </DirectionProvider>,
  );
  screen.getByRole("button", { name: /December 16/ }).focus();
  await user.keyboard("{ArrowLeft}");
  expect(document.activeElement?.textContent).toBe(day);
});
