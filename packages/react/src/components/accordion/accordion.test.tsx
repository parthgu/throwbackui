import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./accordion";

afterEach(cleanup);

const item = (
  <AccordionItem value="returns">
    <AccordionTrigger>Returns</AccordionTrigger>
    <AccordionContent className="pb-8">Within 30 days</AccordionContent>
  </AccordionItem>
);

test("the heading level can be changed for every trigger at once", () => {
  const { rerender } = render(<Accordion>{item}</Accordion>);
  expect(screen.getByRole("heading", { level: 3, name: "Returns" })).toBeTruthy();
  rerender(<Accordion headingLevel={2}>{item}</Accordion>);
  expect(screen.getByRole("heading", { level: 2, name: "Returns" })).toBeTruthy();
});

test("classes for the content go on the text, not on the part that animates", () => {
  render(<Accordion defaultValue={["returns"]}>{item}</Accordion>);
  const text = screen.getByText("Within 30 days");
  expect(text.className).toContain("pb-8");
  expect(text.className).not.toContain("pb-4");
  expect(screen.getByRole("region").className).not.toContain("pb-8");
});
