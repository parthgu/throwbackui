import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { Tool, ToolContent, ToolHeader, ToolInput, ToolOutput } from "./tool";

vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} });
afterEach(cleanup);

const name = (props: Omit<React.ComponentProps<typeof ToolHeader>, "state">) => {
  render(<Tool><ToolHeader state="output-available" {...props} /></Tool>);
  const { textContent } = screen.getByRole("button");
  cleanup();
  return textContent;
};

test("takes its name from the title, the tool name or the type", () => {
  expect(name({ title: "Search orders", toolName: "search", type: "tool-searchOrders" })).toBe("Search ordersDone");
  expect(name({ toolName: "search", type: "dynamic-tool" })).toBe("searchDone");
  expect(name({ type: "tool-searchOrders" })).toBe("searchOrdersDone");
  expect(name({ title: "Bestellungen suchen", stateLabel: "Fertig" })).toBe("Bestellungen suchenFertig");
});

const content = (children: React.ReactNode) => {
  render(<Tool open><ToolContent>{children}</ToolContent></Tool>);
  const { textContent } = document.querySelector("[data-slot=tool-content]")!;
  cleanup();
  return textContent;
};

test("shows text as it is and other values as JSON", () => {
  expect(content(<ToolInput input="Lisbon" />)).toBe("InputLisbon");
  expect(content(<ToolInput input={{ city: "Lisbon" }} />)).toBe('Input{\n  "city": "Lisbon"\n}');
  expect(content(<ToolOutput output={<b>Sunny</b>} />)).toBe("OutputSunny");
  expect(content(<ToolOutput output={0} />)).toBe("Output0");
  expect(content(<ToolOutput output={false} />)).toBe("Outputfalse");
});

test("shows an error instead of the output, and nothing without either", () => {
  expect(content(<ToolOutput output={{ rows: 1 }} errorText="No connection" />)).toBe("ErrorNo connection");
  expect(content(<><ToolInput /><ToolOutput /></>)).toBe("");
});

test("survives a state and a value it doesn't know", () => {
  render(<Tool><ToolHeader title="Search" state={"output-streaming" as "output-available"} /></Tool>);
  expect(screen.getByRole("button").textContent).toBe("Searchoutput-streaming");
  cleanup();
  expect(content(<ToolOutput output={{ id: 10n }} />)).toBe('Output{\n  "id": "10"\n}');
  expect(content(<ToolOutput output="" />)).toBe("");
});
