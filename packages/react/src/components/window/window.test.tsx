import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";
import { WindowControls } from "./window";

afterEach(cleanup);

test("only a dot with a handler is a button, and its name can be translated", async () => {
  const onClose = vi.fn();
  const { container } = render(<WindowControls onClose={onClose} closeLabel="Schließen" />);
  expect(screen.getAllByRole("button")).toHaveLength(1);
  expect(container.querySelectorAll("[aria-hidden=true]")).toHaveLength(2);
  await userEvent.click(screen.getByRole("button", { name: "Schließen" }));
  expect(onClose.mock.calls).toEqual([[]]);
});
