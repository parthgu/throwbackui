import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Alert, AlertTitle } from "./alert";

afterEach(cleanup);

test("is an alert unless another role is set", () => {
  render(
    <>
      <Alert variant="destructive">
        <AlertTitle>Payment failed</AlertTitle>
      </Alert>
      <Alert role="note">
        <AlertTitle>Beta</AlertTitle>
      </Alert>
    </>,
  );
  expect(screen.getByRole("alert").textContent).toBe("Payment failed");
  expect(screen.getByRole("note").textContent).toBe("Beta");
});
