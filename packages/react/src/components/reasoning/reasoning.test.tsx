import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { Reasoning, ReasoningContent, ReasoningTrigger } from "./reasoning";

beforeEach(() => void vi.useFakeTimers());
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const example = (props: React.ComponentProps<typeof Reasoning>) => (
  <Reasoning {...props}>
    <ReasoningTrigger />
    <ReasoningContent>Some thoughts</ReasoningContent>
  </Reasoning>
);
const button = () => screen.getByRole("button");
const isOpen = () => button().getAttribute("aria-expanded") === "true";
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

test("is open while the model thinks, then closes and says how long it took", () => {
  const { rerender } = render(example({ isStreaming: true }));
  expect(isOpen()).toBe(true);
  expect(button().textContent).toBe("Thinking…");
  wait(4200);
  rerender(example({ isStreaming: false }));
  expect(isOpen()).toBe(false);
  expect(button().textContent).toBe("Thought for 4 seconds");
});

test("the choice of the user wins", () => {
  const onOpenChange = vi.fn();
  const { rerender } = render(example({ isStreaming: true, onOpenChange }));
  fireEvent.click(button());
  expect(isOpen()).toBe(false);
  fireEvent.click(button());
  rerender(example({ isStreaming: false, onOpenChange }));
  expect(isOpen()).toBe(true);
  expect(onOpenChange.mock.calls.map(([open]) => open)).toEqual([false, true]);
});

test("open and defaultOpen stop it from opening by itself", () => {
  const { unmount } = render(example({ isStreaming: true, defaultOpen: false }));
  expect(isOpen()).toBe(false);
  unmount();
  render(example({ open: true }));
  fireEvent.click(button());
  expect(isOpen()).toBe(true);
});

test("a duration that is passed wins, and none is made up", () => {
  const { rerender } = render(example({}));
  expect(button().textContent).toBe("Thought");
  rerender(example({ duration: 1 }));
  expect(button().textContent).toBe("Thought for 1 second");
});

test("moves focus to the trigger when it closes by itself", () => {
  const example = (isStreaming: boolean) => (
    <Reasoning isStreaming={isStreaming}>
      <ReasoningTrigger />
      <ReasoningContent><a href="/source">Source</a></ReasoningContent>
    </Reasoning>
  );
  const { rerender } = render(example(true));
  screen.getByRole("link").focus();
  rerender(example(false));
  expect(document.activeElement).toBe(screen.getByRole("button"));
});
