import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { AgentCursor, AgentCursorLabel } from "./agent-cursor";

afterEach(cleanup);

test("takes pixels, or a percentage of the container", () => {
  const { container } = render(
    <AgentCursor x="40%" y={120}>
      <AgentCursorLabel>Assistant</AgentCursorLabel>
    </AgentCursor>,
  );
  const cursor = container.firstElementChild as HTMLElement;
  expect(cursor.style.getPropertyValue("--x")).toBe("40cqw");
  expect(cursor.style.getPropertyValue("--y")).toBe("120px");
  expect(cursor.getAttribute("aria-hidden")).toBe("true");
});
