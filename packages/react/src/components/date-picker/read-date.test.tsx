import { cleanup, fireEvent, render } from "@testing-library/react";
import * as locales from "react-day-picker/locale";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { DatePicker } from "./date-picker";

beforeEach(() => {
  vi.useFakeTimers({ now: new Date(2026, 11, 16, 12) });
});
afterEach(() => {
  vi.useRealTimers();
});

/** Types a date, leaves the field, and gives the day that a form would send. */
function readDate(text: string, code: string) {
  const { container } = render(<DatePicker name="day" locale={{ ...locales.enUS, code }} />);
  const input = container.querySelector("input")!;
  fireEvent.change(input, { target: { value: text } });
  fireEvent.blur(input);
  const { value } = container.querySelector<HTMLInputElement>("input[name=day]")!;
  cleanup();
  return value || undefined;
}

const day = "2026-12-25";
const reads = (language: string, cases: Record<string, string | undefined>) => {
  for (const [text, expected] of Object.entries(cases)) {
    test(`${language}: "${text}" is ${expected ?? "not a date"}`, () => {
      expect(readDate(text, language)).toBe(expected);
    });
  }
};

describe("American English", () => {
  reads("en-US", {
    "12/25/2026": day,
    "12/25/26": day,
    "12-25-2026": day,
    "12.25.2026": day,
    "12 25 2026": day,
    "  12/25/2026  ": day,
    "Dec 25 2026": day,
    "Dec 25, 2026": day,
    "December 25, 2026": day,
    "december 25th, 2026": day,
    "DEC. 25, 2026": day,
    "25 December 2026": day,
    "Decem 25 2026": day,
    "2026 Dec 25": day,
    "Dec 25 26": day,
    "2026-12-25": day,
    "2026/12/25": day,
    "1/2/2026": "2026-01-02",
    "1/1/1970": "1970-01-01",
    "Sept 5, 2026": "2026-09-05",
    "May 5, 2026": "2026-05-05",
    // The full-width digits that Japanese keyboards type
    "１２/２５/２０２６": day,
  });
});

describe("things that are not a date, or could mean two", () => {
  reads("en-US", {
    "": undefined,
    " ": undefined,
    "soon": undefined,
    "12": undefined,
    "12/25": undefined,
    "Dec 25": undefined,
    "Dec 2026": undefined,
    "02/30/2026": undefined,
    "04/31/2026": undefined,
    "13/13/2026": undefined,
    "25/12/2026": undefined,
    "0/10/2026": undefined,
    "10/0/2026": undefined,
    "12/25/226": undefined,
    "12/25/20266": undefined,
    "12/25/0026": undefined,
    "12/25/2": undefined,
    "123/25/2026": undefined,
    "12/2026/25": undefined,
    "2026-13-01": undefined,
    "2026-25-12": undefined,
    "12/25/2026 10:30": undefined,
    "12/25/2026 - 12/28/2026": undefined,
    "Ju 5 2026": undefined,
    "Dex 25 2026": undefined,
    "Decemberish 25 2026": undefined,
    "Dec Jan 25 2026": undefined,
    "11/25/2026 Dec": undefined,
    "tomorrow 5 2026": undefined,
  });
});

describe("leap days", () => {
  reads("en-US", {
    "2/29/2028": "2028-02-29",
    "Feb 29 2028": "2028-02-29",
    "2/29/2027": undefined,
    "2/29/2000": "2000-02-29",
    "2/29/1900": undefined,
    "2/29/2100": undefined,
  });
});

describe("two digits mean the last 80 years or the next 20", () => {
  reads("en-US", {
    "1/1/00": "2000-01-01",
    "1/1/45": "2045-01-01",
    "1/1/46": "1946-01-01",
    "1/1/84": "1984-01-01",
    "1/1/99": "1999-01-01",
  });
});

describe("other languages", () => {
  reads("en-GB", { "25/12/2026": day, "12/25/2026": undefined, "25 Dec 2026": day, "5/6/2026": "2026-06-05" });
  reads("de", {
    "25.12.2026": day,
    "25.12.26": day,
    "5.6.2026": "2026-06-05",
    "25. Dezember 2026": day,
    "25 dez 2026": day,
    "3. März 2026": "2026-03-03",
    "3. Marz 2026": "2026-03-03",
    "12.25.2026": undefined,
    "2026-12-25": day,
  });
  reads("ja", {
    "2026/12/25": day,
    "26/12/25": day,
    "2026年12月25日": day,
    "２０２６年１２月２５日": day,
    // The day or the month could come first.
    "12/05/2026": undefined,
  });
  reads("pl", {
    "25.12.2026": day,
    "25 gru 2026": day,
    "25 grudnia 2026": day,
    "25 grudzień 2026": day,
    "5 paź 2026": "2026-10-05",
    "5 paz 2026": "2026-10-05",
    "5 ma 2026": undefined,
  });
  reads("ar", {
    "25/12/2026": day,
    "٢٥/١٢/٢٠٢٦": day,
    "25 ديسمبر 2026": day,
    "٢٥ ديسمبر ٢٠٢٦": day,
    "٣٠/٠٢/٢٠٢٦": undefined,
  });
  reads("fa", { "۲۰۲۶/۱۲/۲۵": day });
  reads("ko", { "2026. 12. 25.": day, "2026년 12월 25일": day });
  reads("zh-CN", { "2026年12月25日": day });
  reads("pt-BR", { "25 de dezembro de 2026": day, "25 de dez. de 2026": day, "25 de 2026": undefined });
  reads("tr", { "25 ARALIK 2026": day, "5 Kasım 2026": "2026-11-05" });
  reads("hu", { "2026. dec. 25.": day, "26 dec 25": day });
});

test("reads back everything the picker writes, in every language of React DayPicker", () => {
  const failed: string[] = [];
  for (const { code } of Object.values(locales)) {
    // "First month" is also part of "eleventh month" there. Numbers work.
    if (code === "mn") continue;
    for (const style of [{ dateStyle: "medium" }, { dateStyle: "long" }, { dateStyle: "short" }] as const) {
      const format = new Intl.DateTimeFormat(code, { ...style, calendar: "gregory", numberingSystem: "latn" });
      for (let month = 0; month < 12; month++) {
        for (const date of [new Date(2026, month, 2), new Date(2031, month, 28)]) {
          const iso = `${date.getFullYear()}-${String(month + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
          const text = format.format(date);
          if (readDate(text, code) !== iso) failed.push(`${code}: ${text} → ${readDate(text, code)}`);
        }
      }
    }
  }
  expect(failed).toEqual([]);
}, 60_000);
