import { createRef } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import {
  Confirmation,
  ConfirmationAccepted,
  ConfirmationAction,
  ConfirmationActions,
  ConfirmationRejected,
  ConfirmationRequest,
  ConfirmationTitle,
} from "./confirmation";

afterEach(cleanup);

const example = (props: React.ComponentProps<typeof Confirmation>) => (
  <Confirmation {...props}>
    <ConfirmationTitle>
      <ConfirmationRequest>Send it?</ConfirmationRequest>
      <ConfirmationAccepted>Sent</ConfirmationAccepted>
      <ConfirmationRejected>Not sent</ConfirmationRejected>
    </ConfirmationTitle>
    <ConfirmationActions>
      <ConfirmationAction>Send</ConfirmationAction>
    </ConfirmationActions>
  </Confirmation>
);

test("shows nothing without a question", () => {
  const { container, rerender } = render(example({}));
  expect(container.childElementCount).toBe(0);
  rerender(example({ approval: { id: "1" }, state: "input-available" }));
  expect(container.childElementCount).toBe(0);
});

test("shows the question, then the answer without buttons", () => {
  const { rerender } = render(example({ approval: { id: "1" }, state: "approval-requested" }));
  expect(screen.getByRole("group", { name: "Send it?" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "Send" })).toBeTruthy();
  for (const [approved, name] of [[true, "Sent"], [false, "Not sent"]] as const) {
    rerender(example({ approval: { approved } }));
    expect(screen.getByRole("group", { name })).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  }
  rerender(example({ approval: { id: "1" }, state: "output-denied" }));
  expect(screen.getByRole("group", { name: "Not sent" })).toBeTruthy();
});

test("focus moves from a button to the answer, and stays put when it was somewhere else", () => {
  const { rerender } = render(example({ approval: {} }));
  screen.getByRole("button").focus();
  rerender(example({ approval: { approved: true } }));
  expect(document.activeElement).toBe(screen.getByRole("group"));
  cleanup();

  const other = render(example({ approval: {} }));
  other.rerender(example({ approval: { approved: true } }));
  expect(document.activeElement).toBe(document.body);
});

test("keeps the focus after the answer, also with a ref", () => {
  const ref = createRef<HTMLDivElement>();
  const { rerender } = render(example({ ref, approval: {} }));
  screen.getByRole("button", { name: "Send" }).focus();
  rerender(example({ ref, approval: { approved: true } }));
  expect(ref.current).toBe(screen.getByRole("group"));
  expect(document.activeElement).toBe(ref.current);
});
