import * as React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test } from "vitest";
import { Textarea } from "./textarea";

afterEach(cleanup);

test("is a textarea that takes a ref, rows, a style and native events", async () => {
  const ref = React.createRef<HTMLTextAreaElement>();
  let typed = "";
  render(
    <Textarea
      ref={ref}
      rows={5}
      style={{ color: "red" }}
      onChange={(event) => (typed = event.target.value)}
    />,
  );
  const box = screen.getByRole<HTMLTextAreaElement>("textbox");
  expect(ref.current).toBe(box);
  expect(box.tagName).toBe("TEXTAREA");
  expect(box.rows).toBe(5);
  expect(box.style.getPropertyValue("--rows")).toBe("5");
  expect(box.style.color).toBe("red");
  await userEvent.type(box, "One{Enter}Two");
  expect(typed).toBe("One\nTwo");
});
