import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown-menu";

afterEach(cleanup);

test("marks destructive and inset rows", () => {
  render(
    <DropdownMenu open>
      <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem inset>Rename</DropdownMenuItem>
        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>,
  );
  const [rename, remove] = screen.getAllByRole("menuitem");
  expect(rename!.dataset).toMatchObject({ inset: "", variant: "default" });
  expect(remove!.dataset.variant).toBe("destructive");
  expect(remove!.dataset.inset).toBeUndefined();
});

test("closes after an action, but stays open for a checkbox", async () => {
  const onCheckedChange = vi.fn();
  const onClick = vi.fn();
  render(
    <DropdownMenu>
      <DropdownMenuTrigger>View</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuCheckboxItem onCheckedChange={onCheckedChange}>Previews</DropdownMenuCheckboxItem>
        <DropdownMenuItem onClick={onClick}>Reset</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>,
  );
  await userEvent.click(screen.getByRole("button", { name: "View" }));
  const previews = await screen.findByRole("menuitemcheckbox", { name: "Previews" });
  await userEvent.click(previews);
  expect(onCheckedChange.mock.calls[0]?.[0]).toBe(true);
  expect(previews.getAttribute("aria-checked")).toBe("true");

  await userEvent.click(screen.getByRole("menuitem", { name: "Reset" }));
  expect(onClick).toHaveBeenCalledTimes(1);
  await vi.waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
});
