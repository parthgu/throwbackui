import { act, cleanup, screen } from "@testing-library/react";
import { hydrateRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";
import { NumberField, NumberFieldInput } from "../components/number-field/number-field";

let root: Root | undefined;
afterEach(() => {
  act(() => root?.unmount());
  document.body.innerHTML = "";
  cleanup();
});

/** Puts the page on the screen as the server sends it, and types before React takes it over. */
async function load(typed: string | null, onValueChange = vi.fn()) {
  const page = (
    <NumberField defaultValue={2} onValueChange={onValueChange}>
      <NumberFieldInput aria-label="Seats" />
    </NumberField>
  );
  const container = document.body.appendChild(document.createElement("div"));
  container.innerHTML = renderToString(page);
  const input = screen.getByLabelText<HTMLInputElement>("Seats");
  if (typed !== null) {
    input.focus();
    input.value = typed;
  }
  await act(async () => {
    root = hydrateRoot(container, page);
  });
  await act(() => new Promise((done) => setTimeout(done, 5)));
  return { input, onValueChange };
}

test("keeps what was typed before the page was ready", async () => {
  const { input, onValueChange } = await load("14");
  expect(input.value).toBe("14");
  expect(onValueChange.mock.lastCall?.[0]).toBe(14);
  expect(document.activeElement).toBe(input);
});

test("does nothing when nothing was typed", async () => {
  const { input, onValueChange } = await load(null);
  expect(input.value).toBe("2");
  expect(onValueChange).not.toHaveBeenCalled();
});
