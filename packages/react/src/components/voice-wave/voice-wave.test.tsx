import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { VoiceWave } from "./voice-wave";

afterEach(cleanup);

test("is hidden from screen readers, unless it has a name", () => {
  const { container, rerender } = render(<VoiceWave active />);
  expect(container.firstElementChild!.getAttribute("aria-hidden")).toBe("true");
  rerender(<VoiceWave active aria-label="Speaking" />);
  expect(screen.getByRole("img", { name: "Speaking" }).children).toHaveLength(9);
});

test("moves by itself only without a level, and keeps the level between 0 and 1", () => {
  const { container, rerender } = render(<VoiceWave active />);
  const wave = container.firstElementChild as HTMLElement;
  expect(wave.hasAttribute("data-moving")).toBe(true);
  rerender(<VoiceWave active level={3} />);
  expect(wave.hasAttribute("data-moving")).toBe(false);
  expect(wave.style.getPropertyValue("--level")).toBe("1");
  rerender(<VoiceWave />);
  expect(wave.hasAttribute("data-moving")).toBe(false);
});
