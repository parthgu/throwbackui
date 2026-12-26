import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { Table, TableBody, TableCell, TableRow } from "./table";

let resize: () => void;
beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(callback: () => void) {
        resize = callback;
      }
      observe() {}
      disconnect() {}
    },
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("the frame can only have focus while the table is too wide", () => {
  render(
    <Table>
      <TableBody>
        <TableRow>
          <TableCell>Oslo</TableCell>
        </TableRow>
      </TableBody>
    </Table>,
  );
  const frame = screen.getByRole("table").parentElement!;
  const setWidth = (width: number) => {
    Object.defineProperty(frame, "scrollWidth", { value: width, configurable: true });
    act(() => resize());
  };
  expect(frame.hasAttribute("tabindex")).toBe(false);
  setWidth(500);
  expect(frame.getAttribute("tabindex")).toBe("0");
  setWidth(0);
  expect(frame.hasAttribute("tabindex")).toBe(false);
});
