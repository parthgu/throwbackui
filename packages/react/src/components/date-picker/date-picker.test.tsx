import * as React from "react";
import { Field } from "@base-ui/react/field";
import { Form } from "@base-ui/react/form";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ar, de, th } from "react-day-picker/locale";
import { afterEach, expect, test, vi } from "vitest";
import { DatePicker, type DatePickerProps } from "./date-picker";

afterEach(cleanup);

const start = () => screen.getByRole<HTMLInputElement>("textbox", { name: /Due$/, hidden: true });
const end = () => screen.getByRole<HTMLInputElement>("textbox", { name: "Due, End date", hidden: true });
const trigger = () => screen.getByRole("button", { name: /^Choose/, hidden: true });
const day = (name: RegExp) => screen.getByRole("button", { name });
const open = async () => {
  fireEvent.click(trigger());
  return screen.findByRole("application");
};
const closed = () => waitFor(() => expect(screen.queryByRole("application")).toBeNull());
/** Types over what is there, and leaves the text box. */
const type = async (box: HTMLInputElement, text: string) => {
  await userEvent.clear(box);
  if (text) await userEvent.type(box, text);
  act(() => box.blur());
};
const submitted = (form: HTMLFormElement) => Object.fromEntries(new FormData(form));
const form = () => screen.getByTestId<HTMLFormElement>("form");

test("a typed date becomes neat, and is reported once", async () => {
  const onValueChange = vi.fn();
  render(<DatePicker aria-label="Due" onValueChange={onValueChange} />);
  expect(start().placeholder).toBe("MM/DD/YYYY");
  await type(start(), "12/25/26");
  expect(start().value).toBe("Dec 25, 2026");
  expect(onValueChange).toHaveBeenCalledTimes(1);
  expect(onValueChange).toHaveBeenLastCalledWith(new Date(2026, 11, 25));

  await type(start(), "2026-12-25");
  expect(start().value).toBe("Dec 25, 2026");
  expect(onValueChange).toHaveBeenCalledTimes(1);

  await type(start(), "");
  expect(onValueChange).toHaveBeenLastCalledWith(undefined);
  expect(start().getAttribute("aria-invalid")).not.toBe("true");
});

test("a complete date counts while it is typed, and the text stays as it is", async () => {
  const onValueChange = vi.fn();
  const typing = async (text: string, locale?: DatePickerProps["locale"]) => {
    cleanup();
    onValueChange.mockClear();
    render(<DatePicker aria-label="Due" locale={locale} onValueChange={onValueChange} />);
    await userEvent.type(start(), text);
    expect(start().value).toBe(text);
    return onValueChange.mock.calls.map(([date]) => date?.toDateString());
  };
  expect(await typing("12/25/2026")).toEqual(["Fri Dec 25 2026"]);
  expect(await typing("12/25/26")).toEqual(["Fri Dec 25 2026"]);
  expect(await typing("Dec 25 2026")).toEqual(["Fri Dec 25 2026"]);
  expect(await typing("2026-12-25")).toEqual(["Fri Dec 25 2026"]);
  expect(await typing("2026-12-4")).toEqual(["Fri Dec 04 2026"]);
  expect(await typing("25.12.2026", de)).toEqual(["Fri Dec 25 2026"]);
  // These could still become the year 2026 and the 25th, so they wait until the box is left.
  expect(await typing("12/25/20")).toEqual([]);
  act(() => start().blur());
  expect(onValueChange).toHaveBeenLastCalledWith(new Date(2020, 11, 25));
  expect(await typing("2026-12-2")).toEqual([]);
  act(() => start().blur());
  expect(onValueChange).toHaveBeenLastCalledWith(new Date(2026, 11, 2));
});

test("typing never shows an error, and keeps the old date until there is a new one", async () => {
  const onValueChange = vi.fn();
  render(
    <DatePicker
      aria-label="Due"
      mode="range"
      disabled={{ before: new Date(2026, 11, 5) }}
      defaultValue={{ from: new Date(2026, 11, 9), to: new Date(2026, 11, 12) }}
      onValueChange={onValueChange}
    />,
  );
  // Not a date, not available, and after the end.
  for (const text of ["soon", "12/4/2026", "12/14/2026"]) {
    await userEvent.clear(start());
    await userEvent.type(start(), text);
    expect(start().validationMessage, text).toBe("");
    expect(onValueChange, text).not.toHaveBeenCalled();
  }
  act(() => start().blur());
  expect(end().validationMessage).toBe("The end can't be before the start.");
  // Now the end is wrong, and a new start makes it right.
  await userEvent.clear(start());
  await userEvent.type(start(), "12/10/2026");
  expect(end().validationMessage).toBe("");
  expect([start().value, end().value]).toEqual(["12/10/2026", "Dec 12, 2026"]);
  expect(onValueChange).toHaveBeenLastCalledWith({ from: new Date(2026, 11, 10), to: new Date(2026, 11, 12) });
});

test("a Field's error goes away while the date is typed, before the button is pressed", async () => {
  render(
    <Form>
      <Field.Root name="due">
        <Field.Label>Due</Field.Label>
        <DatePicker required />
        <Field.Error data-testid="error" />
      </Field.Root>
      <button type="submit">Send</button>
    </Form>,
  );
  await userEvent.click(screen.getByText("Send"));
  expect(screen.queryByTestId("error")).not.toBeNull();
  await userEvent.type(start(), "12/25/2026");
  await waitFor(() => expect(screen.queryByTestId("error")).toBeNull());
  expect(document.activeElement).toBe(start());
});

test("text that is not a date stays, with a reason, and is not the old date any more", async () => {
  const onValueChange = vi.fn();
  render(
    <form data-testid="form">
      <DatePicker aria-label="Due" name="due" defaultValue={new Date(2026, 11, 9)} onValueChange={onValueChange} />
    </form>,
  );
  await type(start(), "02/30/2026");
  expect(start().value).toBe("02/30/2026");
  expect(start().getAttribute("aria-invalid")).toBe("true");
  expect(start().validationMessage).toBe("Write the date as MM/DD/YYYY.");
  expect(form().checkValidity()).toBe(false);
  expect(onValueChange).toHaveBeenLastCalledWith(undefined);
  expect(submitted(form())).toEqual({ due: "" });

  await type(start(), "02/28/2026");
  expect(start().value).toBe("Feb 28, 2026");
  expect(start().getAttribute("aria-invalid")).not.toBe("true");
  expect(form().checkValidity()).toBe(true);
  expect(submitted(form())).toEqual({ due: "2026-02-28" });
});

test("a day that is turned off or out of range is refused in the same way", async () => {
  const off: [Partial<DatePickerProps>, string][] = [
    [{ disabled: { before: new Date(2026, 11, 10) } }, "12/9/2026"],
    [{ disabled: [{ dayOfWeek: [0, 6] }] }, "12/12/2026"],
    [{ hidden: new Date(2026, 11, 9) }, "12/9/2026"],
    [{ startMonth: new Date(2026, 11, 15) }, "11/30/2026"],
    [{ endMonth: new Date(2026, 11, 1) }, "1/1/2027"],
  ];
  for (const [props, text] of off) {
    render(<DatePicker aria-label="Due" messages={{ unavailable: "Pick another." }} {...(props as object)} />);
    await type(start(), text);
    expect(start().value).toBe(text);
    expect(start().validationMessage).toBe("Pick another.");
    await type(start(), "12/15/2026");
    expect(start().value).toBe("Dec 15, 2026");
    cleanup();
  }
});

test("Enter settles the text before the form is sent", async () => {
  const onSubmit = vi.fn((event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    return submitted(event.currentTarget);
  });
  render(
    <form data-testid="form" onSubmit={onSubmit}>
      <DatePicker aria-label="Due" name="due" />
      <button type="submit">Send</button>
    </form>,
  );
  await userEvent.type(start(), "13/13/2026{Enter}");
  expect(onSubmit).not.toHaveBeenCalled();
  await userEvent.clear(start());
  await userEvent.type(start(), "Dec 25, 2026{Enter}");
  expect(onSubmit).toHaveReturnedWith({ due: "2026-12-25" });
});

test("a range is two text boxes that submit two days", async () => {
  const onValueChange = vi.fn();
  render(
    <form data-testid="form">
      <DatePicker aria-label="Due" mode="range" name="stay" required onValueChange={onValueChange} />
    </form>,
  );
  expect(form().checkValidity()).toBe(false);
  await type(start(), "12/10/2026");
  expect(onValueChange).toHaveBeenLastCalledWith({ from: new Date(2026, 11, 10), to: undefined });
  expect(form().checkValidity()).toBe(false);

  await type(end(), "12/9/2026");
  expect(end().value).toBe("12/9/2026");
  expect(end().validationMessage).toBe("The end can't be before the start.");
  expect(start().getAttribute("aria-invalid")).toBe("false");
  expect(submitted(form())).toEqual({ stay: "2026-12-10", stayEnd: "" });

  // Moving the start makes the end right after all.
  await type(start(), "12/8/2026");
  expect(end().value).toBe("Dec 9, 2026");
  expect(form().checkValidity()).toBe(true);
  expect(submitted(form())).toEqual({ stay: "2026-12-08", stayEnd: "2026-12-09" });
});

test("half a range can't be sent, even when nothing is required", async () => {
  render(
    <form data-testid="form">
      <DatePicker aria-label="Due" mode="range" name="from" endName="to" />
    </form>,
  );
  expect(form().checkValidity()).toBe(true);
  await type(end(), "12/9/2026");
  expect(form().checkValidity()).toBe(false);
  await type(start(), "12/9/2026");
  expect(submitted(form())).toEqual({ from: "2026-12-09", to: "2026-12-09" });
  expect(form().checkValidity()).toBe(true);
});

test("a typed range keeps to min, max and excludeDisabled", async () => {
  render(
    <DatePicker
      aria-label="Due"
      mode="range"
      min={2}
      max={10}
      excludeDisabled
      disabled={new Date(2026, 11, 15)}
      defaultValue={{ from: new Date(2026, 11, 10), to: new Date(2026, 11, 12) }}
    />,
  );
  for (const [text, fits] of [["12/11/2026", false], ["12/14/2026", true], ["12/16/2026", false], ["12/21/2026", false]] as const) {
    await type(end(), text);
    expect(end().validity.valid, text).toBe(fits);
  }
});

test("goes back to its first value when the form is reset", async () => {
  render(
    <form data-testid="form">
      <DatePicker aria-label="Due" name="due" defaultValue={new Date(2026, 11, 9)} />
    </form>,
  );
  await type(start(), "12/25/2026");
  act(() => form().reset());
  expect(start().value).toBe("Dec 9, 2026");
  await type(start(), "soon");
  act(() => form().reset());
  expect(start().value).toBe("Dec 9, 2026");
  expect(start().validationMessage).toBe("");
  expect(submitted(form())).toEqual({ due: "2026-12-09" });
});

test("a new value from outside replaces what was typed", async () => {
  function Example() {
    const [value, setValue] = React.useState<Date | undefined>(new Date(2026, 11, 9));
    return (
      <>
        <DatePicker aria-label="Due" value={value} onValueChange={setValue} />
        <button onClick={() => setValue(new Date(2026, 11, 16))}>Today</button>
        <button onClick={() => setValue(undefined)}>Clear</button>
      </>
    );
  }
  render(<Example />);
  await type(start(), "soon");
  expect(start().value).toBe("soon");
  fireEvent.click(screen.getByText("Today"));
  expect(start().value).toBe("Dec 16, 2026");
  fireEvent.click(screen.getByText("Clear"));
  expect(start().value).toBe("");
});

test("works with Base UI's Field and Form", async () => {
  const onFormSubmit = vi.fn();
  const validate = vi.fn((value: unknown) => (value === "2026-12-24" ? "That day is full." : null));
  render(
    <Form onFormSubmit={onFormSubmit} data-testid="form">
      <Field.Root name="due" validationMode="onBlur" validate={validate} data-testid="field">
        <Field.Label>Due</Field.Label>
        <DatePicker required />
        <Field.Description>Any weekday.</Field.Description>
        <Field.Error data-testid="error" />
      </Field.Root>
      <button type="submit">Send</button>
    </Form>,
  );
  const send = () => userEvent.click(screen.getByText("Send"));
  const error = () => screen.queryByTestId("error")?.textContent;

  await userEvent.click(screen.getByText("Due"));
  expect(document.activeElement).toBe(start());
  expect(start().getAttribute("aria-describedby")).toBeTruthy();

  await send();
  expect(onFormSubmit).not.toHaveBeenCalled();
  expect(error()).toBeTruthy();
  expect(document.activeElement).toBe(start());
  expect(start().getAttribute("aria-invalid")).toBe("true");

  await type(start(), "soon");
  expect(error()).toBe("Write the date as MM/DD/YYYY.");
  await type(start(), "12/24/2026");
  expect(error()).toBe("That day is full.");
  expect(start().getAttribute("aria-invalid")).toBe("true");
  await type(start(), "12/25/2026");
  await waitFor(() => expect(error()).toBeUndefined());
  expect(screen.getByTestId("field").hasAttribute("data-dirty")).toBe(true);
  await send();
  expect(onFormSubmit.mock.calls[0]![0]).toEqual({ due: "2026-12-25" });
  expect(submitted(form())).toEqual({ due: "2026-12-25" });
});

test("a range in a Field shows one reason, and clears it", async () => {
  const onFormSubmit = vi.fn();
  render(
    <Form onFormSubmit={onFormSubmit} data-testid="form">
      <Field.Root name="stay">
        <Field.Label>Due</Field.Label>
        <DatePicker mode="range" />
        <Field.Error data-testid="error" />
      </Field.Root>
      <button type="submit">Send</button>
    </Form>,
  );
  const error = () => screen.queryByTestId("error")?.textContent;
  const last = screen.getByRole<HTMLInputElement>("textbox", { name: "Due End date" });
  await type(start(), "12/10/2026");
  expect(error()).toBeUndefined();
  await userEvent.click(screen.getByText("Send"));
  expect(error()).toBe("Add both dates.");
  expect(document.activeElement).toBe(last);
  await type(last, "12/12/2026");
  await waitFor(() => expect(error()).toBeUndefined());
  await userEvent.click(screen.getByText("Send"));
  expect(onFormSubmit.mock.calls[0]![0]).toEqual({ stay: "2026-12-10/2026-12-12" });
  expect(submitted(form())).toEqual({ stay: "2026-12-10", stayEnd: "2026-12-12" });
});

test("disabled turns everything off, and readOnly only the changes", () => {
  render(
    <form data-testid="form">
      <DatePicker aria-label="Due" name="due" disabled defaultValue={new Date(2026, 11, 9)} />
    </form>,
  );
  expect(start().disabled).toBe(true);
  expect(trigger()).toHaveProperty("disabled", true);
  expect(submitted(form())).toEqual({});
  cleanup();
  render(
    <form data-testid="form">
      <DatePicker aria-label="Due" name="due" readOnly defaultValue={new Date(2026, 11, 9)} />
    </form>,
  );
  expect(start().readOnly).toBe(true);
  expect(trigger()).toHaveProperty("disabled", true);
  expect(submitted(form())).toEqual({ due: "2026-12-09" });
});

test("the button says what it opens, which date is picked and for which field", async () => {
  render(<DatePicker aria-label="Due" defaultValue={new Date(2026, 11, 9)} />);
  expect(trigger().getAttribute("aria-label")).toBe("Choose a date, Dec 9, 2026, Due");
});

test("picking a day fills the text box, replaces an error and closes", async () => {
  render(<DatePicker aria-label="Due" defaultMonth={new Date(2026, 11, 1)} />);
  await type(start(), "soon");
  await open();
  fireEvent.click(day(/December 9, 2026/));
  await closed();
  expect(start().value).toBe("Dec 9, 2026");
  expect(start().validationMessage).toBe("");
});

test("picking the chosen day again keeps it and closes", async () => {
  const onValueChange = vi.fn();
  render(<DatePicker aria-label="Due" value={new Date(2026, 11, 9)} onValueChange={onValueChange} />);
  await open();
  fireEvent.click(day(/December 9, 2026/));
  await closed();
  expect(onValueChange).not.toHaveBeenCalled();
  expect(start().value).toBe("Dec 9, 2026");
});

test("a half picked range is dropped, and a whole one is reported once", async () => {
  const onValueChange = vi.fn();
  render(
    <DatePicker
      aria-label="Due"
      mode="range"
      defaultValue={{ from: new Date(2026, 11, 10), to: new Date(2026, 11, 16) }}
      onValueChange={onValueChange}
    />,
  );
  await open();
  fireEvent.click(day(/December 22, 2026/));
  fireEvent.keyDown(document.activeElement!, { key: "Escape" });
  await closed();
  expect(onValueChange).not.toHaveBeenCalled();
  expect([start().value, end().value]).toEqual(["Dec 10, 2026", "Dec 16, 2026"]);

  await open();
  fireEvent.click(day(/December 22, 2026/));
  fireEvent.click(day(/December 18, 2026/));
  await closed();
  expect(onValueChange).toHaveBeenCalledTimes(1);
  expect([start().value, end().value]).toEqual(["Dec 18, 2026", "Dec 22, 2026"]);
});

test("a range can be a single day", async () => {
  render(<DatePicker aria-label="Due" mode="range" defaultMonth={new Date(2026, 11, 1)} />);
  await open();
  fireEvent.click(day(/December 22, 2026/));
  fireEvent.click(day(/December 22, 2026/));
  await closed();
  expect([start().value, end().value]).toEqual(["Dec 22, 2026", "Dec 22, 2026"]);
});

test("a day never shifts, whatever the time zone", async () => {
  for (const timeZone of ["Pacific/Auckland", "America/Los_Angeles", "Pacific/Kiritimati", undefined]) {
    const onValueChange = vi.fn();
    render(
      <form data-testid="form">
        <DatePicker
          aria-label="Due"
          name="due"
          timeZone={timeZone}
          defaultMonth={new Date(2026, 11, 15)}
          disabled={{ before: new Date(Date.UTC(2026, 11, 10, 12)) }}
          onValueChange={onValueChange}
        />
      </form>,
    );
    await open();
    fireEvent.click(day(/December 20, 2026/));
    await closed();
    expect(start().value).toBe("Dec 20, 2026");
    expect(submitted(form())).toEqual({ due: "2026-12-20" });
    const picked = +onValueChange.mock.lastCall![0];

    await type(start(), "12/21/2026");
    expect(start().value).toBe("Dec 21, 2026");
    expect(submitted(form())).toEqual({ due: "2026-12-21" });
    await type(start(), "12/20/2026");
    expect(+onValueChange.mock.lastCall![0], "typed and picked give the same moment").toBe(picked);

    // Noon in Greenwich is already the 11th in New Zealand.
    const first = timeZone?.startsWith("Pacific") ? 11 : 10;
    await type(start(), `12/${first - 1}/2026`);
    expect(start().validity.valid).toBe(false);
    await type(start(), `12/${first}/2026`);
    expect(start().validity.valid).toBe(true);
    cleanup();
  }
});

test("speaks the language and the digits of the locale", async () => {
  render(<DatePicker aria-label="Due" locale={de} />);
  expect(start().placeholder).toBe("TT.MM.JJJJ");
  await type(start(), "25. dez 26");
  expect(start().value).toBe("25.12.2026");
  cleanup();

  render(<DatePicker aria-label="Due" locale={ar} numerals="arab" />);
  await type(start(), "٢٥/١٢/٢٠٢٦");
  expect(start().value).toContain("٢٠٢٦");
  // What it wrote can be edited and read again.
  await type(start(), `${start().value} `);
  expect(start().validity.valid).toBe(true);
});

test("uses the same year as the grid in every locale", async () => {
  render(<DatePicker aria-label="Due" locale={th} value={new Date(2026, 11, 9)} />);
  expect(start().value).toContain("2026");
  expect((await open()).getAttribute("aria-label")).toContain("2026");
});

test("opens on the picked month, and names the month it really shows", async () => {
  render(<DatePicker aria-label="Due" defaultMonth={new Date(2026, 5, 1)} value={new Date(2026, 7, 20)} />);
  expect((await open()).getAttribute("aria-label")).toBe("August 2026");
  cleanup();

  render(<DatePicker aria-label="Due" endMonth={new Date(2010, 11, 1)} />);
  expect((await open()).getAttribute("aria-label")).toBe("December 2010");
});

test("ref and data attributes reach the text box, style the field, and blur waits for the whole field", async () => {
  const ref = React.createRef<HTMLInputElement>();
  const onBlur = vi.fn((event: React.FocusEvent<HTMLInputElement>) => event.target.validationMessage);
  render(
    <DatePicker aria-label="Due" mode="range" ref={ref} style={{ width: 200 }} onBlur={onBlur} data-testid="due" />,
  );
  expect(ref.current).toBe(start());
  expect(screen.getByTestId("due")).toBe(start());
  expect(start().closest<HTMLElement>("[data-slot=date-picker]")!.style.width).toBe("200px");
  await userEvent.click(start());
  await userEvent.tab();
  expect(document.activeElement).toBe(end());
  expect(onBlur).not.toHaveBeenCalled();
  await userEvent.type(end(), "soon");
  await userEvent.click(document.body);
  expect(onBlur).toHaveReturnedWith("Write the date as MM/DD/YYYY.");
});

test("null is an empty value, and the calendar can be controlled", () => {
  const onOpenChange = vi.fn();
  const { rerender } = render(<DatePicker aria-label="Due" value={null} onOpenChange={onOpenChange} />);
  expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("");
  fireEvent.click(screen.getByRole("button"));
  expect(onOpenChange).toHaveBeenLastCalledWith(true);
  rerender(<DatePicker aria-label="Due" value={null} open={false} onOpenChange={onOpenChange} />);
  expect(screen.queryByRole("grid")).toBeNull();
  rerender(<DatePicker aria-label="Due" value={null} open onOpenChange={onOpenChange} />);
  expect(screen.getByRole("grid")).toBeTruthy();
});
