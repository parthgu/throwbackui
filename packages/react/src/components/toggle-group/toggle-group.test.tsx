import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group";

afterEach(cleanup);

const items = (
  <>
    <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
    <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
  </>
);
const pressed = () =>
  screen.getAllByRole("button", { pressed: true }).map((item) => item.textContent);

test("keeps several on with multiple, and one without it", async () => {
  const onValueChange = vi.fn();
  const { unmount } = render(
    <ToggleGroup multiple defaultValue={["bold"]} onValueChange={onValueChange}>
      {items}
    </ToggleGroup>,
  );
  await userEvent.click(screen.getByText("Italic"));
  expect(pressed()).toEqual(["Bold", "Italic"]);
  expect(onValueChange.mock.lastCall![0]).toEqual(["bold", "italic"]);
  unmount();

  render(<ToggleGroup defaultValue={["bold"]}>{items}</ToggleGroup>);
  await userEvent.click(screen.getByText("Italic"));
  expect(pressed()).toEqual(["Italic"]);
  await userEvent.click(screen.getByText("Italic"));
  expect(screen.queryAllByRole("button", { pressed: true })).toEqual([]);
});

test("the variant and size of the group win over those of an item", () => {
  render(
    <ToggleGroup variant="outline" size="lg">
      <ToggleGroupItem value="a" size="sm">
        A
      </ToggleGroupItem>
    </ToggleGroup>,
  );
  expect(screen.getByRole("button").className).toContain("h-12");
  expect(screen.getByRole("button").dataset.variant).toBe("outline");
});

test("an item can have its own size when the group has none", () => {
  render(
    <ToggleGroup>
      <ToggleGroupItem value="a" size="sm">
        A
      </ToggleGroupItem>
    </ToggleGroup>,
  );
  expect(screen.getByRole("button").className).toContain("h-8");
});

test("keeps its spacing when it is given a style", () => {
  render(
    <ToggleGroup spacing={4} style={{ marginTop: 8 }}>
      {items}
    </ToggleGroup>,
  );
  const { style } = screen.getByRole("group");
  expect(style.getPropertyValue("--tb-gap")).toBe("4");
  expect(style.marginTop).toBe("8px");
});
