import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";
import { Switch } from "./switch";

afterEach(cleanup);

test("is named by the label around it, and changes when the label is pressed", async () => {
  const onCheckedChange = vi.fn();
  render(
    <label>
      <Switch onCheckedChange={onCheckedChange} />
      Notifications
    </label>,
  );
  await userEvent.click(screen.getByText("Notifications"));
  expect(screen.getByRole("switch", { name: "Notifications" }).getAttribute("aria-checked")).toBe("true");
  expect(onCheckedChange).toHaveBeenCalledTimes(1);
  expect(onCheckedChange.mock.calls[0]![0]).toBe(true);
});

test("has two sizes, and lets className change the look", () => {
  render(
    <>
      <Switch aria-label="One" />
      <Switch aria-label="Two" size="sm" className="p-1" />
    </>,
  );
  expect(screen.getByRole("switch", { name: "One" }).dataset.size).toBe("default");
  const small = screen.getByRole("switch", { name: "Two" });
  expect(small.dataset.size).toBe("sm");
  expect(small.classList.contains("p-1")).toBe(true);
  expect(small.classList.contains("p-0.5")).toBe(false);
});
