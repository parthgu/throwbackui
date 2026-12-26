import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";

afterEach(cleanup);

const roles = { viewer: "Can view", editor: "Can edit" };
const example = (props: { defaultValue?: string; onValueChange?: (value: string | null) => void }) => (
  <Select items={roles} {...props}>
    <SelectTrigger aria-label="Role">
      <SelectValue placeholder="Pick a role" />
    </SelectTrigger>
    <SelectContent>
      {Object.entries(roles).map(([value, label]) => (
        <SelectItem key={value} value={value}>
          {label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);

test("shows the label, not the value, in HTML from the server", () => {
  const html = renderToString(example({ defaultValue: "editor" }));
  expect(html).toContain("Can edit");
  expect(html).not.toContain("Pick a role");
  expect(renderToString(example({}))).toContain("Pick a role");
});

test("picks an option and shows its label", async () => {
  const onValueChange = vi.fn();
  render(example({ onValueChange }));
  const trigger = screen.getByRole("combobox", { name: "Role" });
  trigger.focus();
  await userEvent.keyboard("{Enter}");
  await userEvent.click(await screen.findByRole("option", { name: "Can edit" }));
  expect(onValueChange.mock.calls[0]![0]).toBe("editor");
  expect(trigger.textContent).toBe("Can edit");
});

test("lets className override the width and the height", () => {
  render(
    <Select>
      <SelectTrigger aria-label="Role" size="sm" className="w-full" />
    </Select>,
  );
  const { classList, dataset } = screen.getByRole("combobox");
  expect(dataset.size).toBe("sm");
  expect(classList.contains("w-full")).toBe(true);
  expect(classList.contains("w-fit")).toBe(false);
});
