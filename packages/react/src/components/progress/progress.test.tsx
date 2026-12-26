import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Progress, ProgressLabel, ProgressValue } from "./progress";

afterEach(cleanup);

test("includes its bar, and takes its name from the label", () => {
  render(
    <Progress value={3} max={4}>
      <ProgressLabel>Upload</ProgressLabel>
      <ProgressValue />
    </Progress>,
  );
  const bar = screen.getByRole("progressbar", { name: "Upload" });
  expect(bar.getAttribute("aria-valuenow")).toBe("3");
  expect(bar.querySelector<HTMLElement>("[data-slot=progress-indicator]")!.style.width).toBe("75%");
  expect(bar.querySelectorAll("[data-slot=progress-track]")).toHaveLength(1);
});

test("has no value while it isn't known", () => {
  render(<Progress value={null} variant="flat" aria-label="Export" />);
  const bar = screen.getByRole("progressbar", { name: "Export" });
  expect(bar.hasAttribute("aria-valuenow")).toBe(false);
  expect(bar.dataset.variant).toBe("flat");
});
