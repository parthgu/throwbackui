import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";

afterEach(cleanup);

test("has the same slots and sizes as shadcn's Card", () => {
  const { container, rerender } = render(
    <Card>
      <CardHeader>
        <CardTitle>Title</CardTitle>
        <CardDescription>Description</CardDescription>
        <CardAction>Action</CardAction>
      </CardHeader>
      <CardContent>Content</CardContent>
      <CardFooter>Footer</CardFooter>
    </Card>,
  );
  const slots = [...container.querySelectorAll<HTMLElement>("[data-slot]")].map((el) => el.dataset.slot);
  expect(slots).toEqual([
    "card",
    "card-header",
    "card-title",
    "card-description",
    "card-action",
    "card-content",
    "card-footer",
  ]);
  const card = container.firstElementChild as HTMLElement;
  expect(card.dataset.size).toBe("default");
  rerender(<Card size="sm" />);
  expect(card.dataset.size).toBe("sm");
});

test("lets className override the space inside", () => {
  render(<Card className="[--card-spacing:--spacing(8)]">Text</Card>);
  const { className } = screen.getByText("Text");
  expect(className).toContain("[--card-spacing:--spacing(8)]");
  expect(className).not.toContain(" [--card-spacing:--spacing(6)]");
});

test("lets className set the padding, also when a picture comes first", () => {
  render(<Card className="p-5">Text</Card>);
  const { className } = screen.getByText("Text");
  expect(className).toContain("p-5");
  // A picture only changes the variables, which nothing reads anymore.
  expect(className).not.toContain("pt-(--card-top)");
  expect(className).not.toContain("pb-(--card-bottom)");
  expect(className).not.toContain(":pt-0");
});
