import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogTitle,
} from "./alert-dialog";
import { Dialog, DialogContent } from "../dialog/dialog";

afterEach(cleanup);

test("the action leaves it open, and Cancel closes it", async () => {
  const onClick = vi.fn();
  const onOpenChange = vi.fn();
  render(
    <AlertDialog defaultOpen onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogTitle>Delete it?</AlertDialogTitle>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction onClick={onClick}>Delete</AlertDialogAction>
      </AlertDialogContent>
    </AlertDialog>,
  );
  expect(screen.getByRole("alertdialog", { name: "Delete it?" })).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
  await userEvent.click(screen.getByRole("button", { name: "Delete" }));
  expect(onClick).toHaveBeenCalledOnce();
  expect(onOpenChange).not.toHaveBeenCalled();
  await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
  expect(onOpenChange.mock.lastCall![0]).toBe(false);
});

test("its parts have slots of their own, also inside a dialog that isn't modal", () => {
  render(
    <Dialog open modal={false}>
      <DialogContent>
        <AlertDialog open>
          <AlertDialogContent>
            <AlertDialogTitle>Delete?</AlertDialogTitle>
            <AlertDialogCancel className="mine" render={<button type="button" />}>Keep</AlertDialogCancel>
          </AlertDialogContent>
        </AlertDialog>
      </DialogContent>
    </Dialog>,
  );
  for (const part of ["portal", "overlay", "content"]) {
    expect(document.querySelectorAll(`[data-slot=alert-dialog-${part}]`)).toHaveLength(1);
  }
  expect(screen.getByRole("button", { name: "Keep" }).className).toContain("mine");
});
