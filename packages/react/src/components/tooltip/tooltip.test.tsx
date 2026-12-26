import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";

afterEach(cleanup);

test("opens on focus, and lets className override the width", async () => {
  render(
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger aria-label="Archive" />
        <TooltipContent className="max-w-80">Archive</TooltipContent>
      </Tooltip>
    </TooltipProvider>,
  );
  expect(screen.queryByText("Archive")).toBeNull();
  fireEvent.focus(screen.getByRole("button", { name: "Archive" }));
  const { className } = await screen.findByText("Archive");
  expect(className).toContain("max-w-80");
  expect(className).not.toContain("16rem");
});
