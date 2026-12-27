import { createRef, useState } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "./command";

beforeEach(() => {
  Element.prototype.scrollIntoView = () => {};
});
afterEach(cleanup);

const shown = () => screen.queryAllByRole("option").map((option) => option.textContent);
const field = () => screen.getByRole("combobox");

function Example({ onSelect, ...props }: React.ComponentProps<typeof Command> & { onSelect?: (value: string) => void }) {
  return (
    <Command label="Commands" {...props}>
      <CommandInput />
      <CommandList>
        <CommandGroup heading="Create">
          <CommandItem onSelect={onSelect}>
            New document<CommandShortcut>⌘N</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={onSelect} keywords={["meeting"]}>
            New event
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Places">
          <CommandItem value="malmo-office" onSelect={onSelect} keywords={["Malmö"]}>
            Office
          </CommandItem>
          <CommandItem disabled onSelect={onSelect}>
            Archive
          </CommandItem>
        </CommandGroup>
      </CommandList>
      <CommandEmpty>Nothing found.</CommandEmpty>
    </Command>
  );
}

test("finds items by every word, by keyword and without accents, but not by shortcut", async () => {
  render(<Example />);
  expect(shown()).toHaveLength(4);
  expect(screen.queryByText("Nothing found.")).toBeNull();
  for (const [search, found] of [
    ["document new", ["New document⌘N"]],
    ["MEET", ["New event"]],
    ["malmo", ["Office"]],
    ["  new  ", ["New document⌘N", "New event"]],
    ["⌘N", []],
    ["nd", []],
  ] as const) {
    await userEvent.clear(field());
    await userEvent.type(field(), search);
    expect(shown(), search).toEqual(found);
  }
  expect(screen.getByRole("status").textContent).toBe("Nothing found.");
  await userEvent.clear(field());
  expect(shown()).toHaveLength(4);
  expect(screen.getByRole("status").textContent).toBe("");
});

test("Enter runs the highlighted item with its value", async () => {
  const onSelect = vi.fn();
  const onValueChange = vi.fn();
  render(<Example onSelect={onSelect} onValueChange={onValueChange} />);
  await userEvent.type(field(), "new{ArrowDown}{Enter}");
  expect(onSelect.mock.calls).toEqual([["New event"]]);
  expect(onValueChange).toHaveBeenLastCalledWith("New event");
  await userEvent.clear(field());
  await userEvent.type(field(), "office{Enter}");
  expect(onSelect).toHaveBeenLastCalledWith("malmo-office");
  await userEvent.clear(field());
  await userEvent.type(field(), "archive{Enter}");
  expect(onSelect).toHaveBeenCalledTimes(2);
  // The search stays as it was.
  expect(field()).toHaveProperty("value", "archive");
});

test("a space is typed instead of running the first item", async () => {
  const onSelect = vi.fn();
  render(<Example onSelect={onSelect} />);
  await userEvent.type(field(), " ");
  expect(field()).toHaveProperty("value", " ");
  expect(onSelect).not.toHaveBeenCalled();
});

test("the separator is hidden while searching", async () => {
  render(<Example />);
  const separator = () => document.querySelector("[data-slot=command-separator]");
  expect(separator()).toBeTruthy();
  await userEvent.type(field(), "n");
  expect(separator()).toBeNull();
});

test("takes another filter, or none", async () => {
  const filter = vi.fn((value: string, search: string) => (value.startsWith(search) ? 1 : 0));
  const { unmount } = render(<Example filter={filter} />);
  await userEvent.type(field(), "Off");
  expect(shown()).toEqual([]);
  expect(filter).toHaveBeenCalledWith("malmo-office", "Off", ["Malmö"]);
  unmount();
  render(<Example shouldFilter={false} />);
  await userEvent.type(field(), "zzz");
  expect(shown()).toHaveLength(4);
});

test("the search can be controlled, and items can come and go", async () => {
  function Search() {
    const [search, setSearch] = useState("");
    const results = ["Lima", "Lisbon", "Oslo"].filter((city) => city.startsWith(search));
    return (
      <Command shouldFilter={false} label="City">
        <CommandInput value={search} onValueChange={setSearch} />
        <CommandList>
          {results.map((city) => (
            <CommandItem key={city}>{city}</CommandItem>
          ))}
        </CommandList>
        <CommandEmpty>Nothing found.</CommandEmpty>
        <button onClick={() => setSearch("")}>Reset</button>
      </Command>
    );
  }
  render(<Search />);
  await userEvent.type(field(), "Li");
  expect(shown()).toEqual(["Lima", "Lisbon"]);
  await userEvent.type(field(), "x");
  expect(screen.getByText("Nothing found.")).toBeTruthy();
  await userEvent.click(screen.getByText("Reset"));
  expect(field()).toHaveProperty("value", "");
  expect(shown()).toHaveLength(3);
});

test("an item with forceMount always stays", async () => {
  render(
    <Command label="Add">
      <CommandInput />
      <CommandList>
        <CommandItem>Lima</CommandItem>
        <CommandItem forceMount>Add a city</CommandItem>
      </CommandList>
    </Command>,
  );
  await userEvent.type(field(), "Oslo");
  expect(shown()).toEqual(["Add a city"]);
});

test("refs and names reach the input", () => {
  const ref = createRef<HTMLInputElement>();
  render(
    <Command label="Commands">
      <CommandInput ref={ref} />
      <CommandList />
    </Command>,
  );
  expect(ref.current).toBe(screen.getByRole("combobox", { name: "Commands" }));
});

test("an item with a ref still knows its text", async () => {
  const ref = createRef<HTMLDivElement>();
  render(
    <Command label="Commands">
      <CommandInput />
      <CommandList>
        <CommandItem ref={ref}>Calendar</CommandItem>
        <CommandItem>Mail</CommandItem>
      </CommandList>
    </Command>,
  );
  expect(ref.current!.textContent).toBe("Calendar");
  await userEvent.type(field(), "mail");
  expect(shown()).toEqual(["Mail"]);
});
