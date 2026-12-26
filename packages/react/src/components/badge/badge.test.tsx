import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Badge } from "./badge";

afterEach(cleanup);

test("is plain text with the same data attributes as shadcn's Badge", () => {
  render(<Badge variant="destructive">Late</Badge>);
  const badge = screen.getByText("Late");
  expect(badge.tagName).toBe("SPAN");
  expect(badge.dataset).toMatchObject({ slot: "badge", variant: "destructive" });
});

test("becomes a real link and keeps its look", () => {
  render(
    <Badge className="rounded-full" render={<a href="/releases" />}>
      Version 2.4
    </Badge>,
  );
  const link = screen.getByRole("link", { name: "Version 2.4" });
  expect(link.getAttribute("href")).toBe("/releases");
  expect(link.className).toContain("bg-tb-soft");
  expect(link.className).toContain("rounded-full");
});
