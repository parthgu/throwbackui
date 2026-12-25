import * as React from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { th } from "react-day-picker/locale";
import { afterEach, expect, test, vi } from "vitest";
import { DatePicker } from "./date-picker";

afterEach(cleanup);

const trigger = () => screen.getByRole("button", { name: "Due", hidden: true });
const day = (name: string | RegExp) => screen.getByRole("button", { name });
const open = async () => {
  fireEvent.click(trigger());
  return screen.findByRole("application");
};
const closed = () => waitFor(() => expect(screen.queryByRole("application")).toBeNull());

test("keeps the date by itself when it is not controlled", async () => {
  render(<DatePicker aria-label="Due" defaultMonth={new Date(2026, 11, 1)} />);
  await open();
  fireEvent.click(day(/December 9, 2026/));
  await closed();
  expect(trigger().textContent).toBe("Dec 9, 2026");
});

test("picking the chosen day again keeps it and closes", async () => {
  const onSelect = vi.fn();
  render(<DatePicker aria-label="Due" selected={new Date(2026, 11, 9)} onSelect={onSelect} />);
  await open();
  fireEvent.click(day(/December 9, 2026/));
  await closed();
  expect(onSelect.mock.calls.every(([date]) => date instanceof Date)).toBe(true);
  expect(trigger().textContent).toBe("Dec 9, 2026");
});

test("a half picked range is dropped, and a whole one is reported once", async () => {
  const onSelect = vi.fn();
  function Example() {
    const [range, setRange] = React.useState({
      from: new Date(2026, 11, 10),
      to: new Date(2026, 11, 16),
    });
    return (
      <DatePicker
        aria-label="Due"
        mode="range"
        selected={range}
        onSelect={(next) => {
          onSelect(next);
          setRange(next);
        }}
      />
    );
  }
  render(<Example />);
  await open();
  fireEvent.click(day(/December 22, 2026/));
  fireEvent.keyDown(document.activeElement!, { key: "Escape" });
  await closed();
  expect(onSelect).not.toHaveBeenCalled();
  expect(trigger().textContent).toBe("Dec 10 – 16, 2026");

  await open();
  fireEvent.click(day(/December 22, 2026/));
  fireEvent.click(day(/December 18, 2026/));
  await closed();
  expect(onSelect).toHaveBeenCalledTimes(1);
  expect(trigger().textContent).toBe("Dec 18 – 22, 2026");
});

test("a range can be a single day", async () => {
  render(<DatePicker aria-label="Due" mode="range" defaultMonth={new Date(2026, 11, 1)} />);
  await open();
  fireEvent.click(day(/December 22, 2026/));
  fireEvent.click(day(/December 22, 2026/));
  await closed();
  expect(trigger().textContent).toBe("Dec 22, 2026");
});

test("shows the picked day in the calendar's time zone", async () => {
  for (const timeZone of ["Pacific/Auckland", "America/Los_Angeles"]) {
    render(<DatePicker aria-label="Due" timeZone={timeZone} defaultMonth={new Date(2026, 11, 15)} />);
    await open();
    fireEvent.click(day(/December 20, 2026/));
    await closed();
    expect(trigger().textContent).toBe("Dec 20, 2026");
    cleanup();
  }
});

test("uses the same year as the grid in every locale", async () => {
  render(<DatePicker aria-label="Due" locale={th} selected={new Date(2026, 11, 9)} />);
  expect(trigger().textContent).toContain("2026");
  expect((await open()).getAttribute("aria-label")).toContain("2026");
});

test("opens on the picked month, and names the month it really shows", async () => {
  render(
    <DatePicker
      aria-label="Due"
      defaultMonth={new Date(2026, 5, 1)}
      selected={new Date(2026, 7, 20)}
    />,
  );
  expect((await open()).getAttribute("aria-label")).toBe("August 2026");
  cleanup();

  render(<DatePicker aria-label="Due" endMonth={new Date(2010, 11, 1)} />);
  expect((await open()).getAttribute("aria-label")).toBe("December 2010");
});

test("ref, style, blur and data attributes reach the button", () => {
  const ref = React.createRef<HTMLButtonElement>();
  const onBlur = vi.fn();
  render(
    <DatePicker aria-label="Due" ref={ref} style={{ width: 200 }} onBlur={onBlur} data-testid="due" />,
  );
  expect(ref.current).toBe(trigger());
  expect(screen.getByTestId("due")).toBe(trigger());
  expect(trigger().style.width).toBe("200px");
  fireEvent.blur(trigger());
  expect(onBlur).toHaveBeenCalled();
});
