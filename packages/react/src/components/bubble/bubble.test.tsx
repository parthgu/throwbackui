import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Bubble, BubbleContent } from "./bubble";

afterEach(cleanup);

test("exposes the same data attributes as shadcn's Bubble", () => {
  render(
    <Bubble variant="secondary" align="end" data-testid="bubble">
      <BubbleContent>Hello</BubbleContent>
    </Bubble>,
  );
  const { dataset } = screen.getByTestId("bubble");
  expect(dataset).toMatchObject({ slot: "bubble", variant: "secondary", align: "end" });
  expect(screen.getByText("Hello").dataset.slot).toBe("bubble-content");
});

test("content can be a button", () => {
  render(
    <Bubble>
      <BubbleContent render={<button type="button" />}>Try again</BubbleContent>
    </Bubble>,
  );
  expect(screen.getByRole("button", { name: "Try again" })).toBeTruthy();
});
