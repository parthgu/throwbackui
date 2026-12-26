import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test } from "vitest";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";

afterEach(cleanup);

const avatar = (
  <Avatar>
    <AvatarImage src="/maya.jpg" alt="Maya Rao" />
    <AvatarFallback>MR</AvatarFallback>
  </Avatar>
);

test("the picture is part of the first HTML", () => {
  expect(renderToString(avatar)).toContain('src="/maya.jpg"');
});

test("shows the initials until the picture has loaded, and never reads both", () => {
  render(avatar);
  expect(screen.getByText("MR")).toBeTruthy();
  expect(screen.queryByRole("img")).toBeNull();
  fireEvent.load(screen.getByAltText("Maya Rao"));
  expect(screen.queryByText("MR")).toBeNull();
  expect(screen.getByRole("img", { name: "Maya Rao" })).toBeTruthy();
});

test("keeps the initials when the picture fails", () => {
  render(avatar);
  fireEvent.error(screen.getByAltText("Maya Rao"));
  expect(screen.getByText("MR")).toBeTruthy();
});
