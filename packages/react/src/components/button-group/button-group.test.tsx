import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "./button-group";

afterEach(cleanup);

test("is a named group that says which way it goes", () => {
  const { rerender } = render(<ButtonGroup aria-label="Actions" />);
  const group = screen.getByRole("group", { name: "Actions" });
  expect(group.dataset.orientation).toBe("horizontal");
  expect(group.className).not.toContain("flex-col");
  rerender(<ButtonGroup aria-label="Actions" orientation="vertical" />);
  expect(group.dataset.orientation).toBe("vertical");
  expect(group.className).toContain("flex-col");
});

test("its text can be a label for the input next to it", () => {
  render(
    <ButtonGroup>
      <ButtonGroupText render={<label htmlFor="weight" />}>kg</ButtonGroupText>
      <input id="weight" />
    </ButtonGroup>,
  );
  expect(screen.getByLabelText("kg").id).toBe("weight");
  // Without its slot, the group would not join it to the input.
  expect(screen.getByText("kg").dataset.slot).toBe("button-group-text");
});

test("a separator stands upright unless told otherwise", () => {
  render(<ButtonGroupSeparator />);
  expect(screen.getByRole("separator").getAttribute("aria-orientation")).toBe("vertical");
});
