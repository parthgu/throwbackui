import { useState, type ComponentProps } from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";
import { Field, FieldError, FieldLabel } from "../field/field";
import {
  PromptInput,
  PromptInputAttachment,
  PromptInputAttachments,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "./prompt-input";

afterEach(cleanup);

function Example(props: ComponentProps<typeof PromptInput>) {
  return (
    <PromptInput {...props}>
      <PromptInputTextarea aria-label="Message" name="message" />
      <PromptInputFooter>
        <PromptInputSubmit />
      </PromptInputFooter>
    </PromptInput>
  );
}

const box = () => screen.getByRole<HTMLTextAreaElement>("textbox");
const button = () => screen.getByRole("button");

test("Enter sends, clears the box and keeps focus", async () => {
  const onSubmit = vi.fn();
  render(<Example onSubmit={onSubmit} />);
  await userEvent.type(box(), "Hello{Enter}");
  expect(onSubmit).toHaveBeenCalledExactlyOnceWith("Hello", expect.anything());
  expect(box().value).toBe("");
  expect(document.activeElement).toBe(box());
});

test("Shift+Enter makes a new line", async () => {
  const onSubmit = vi.fn();
  render(<Example onSubmit={onSubmit} />);
  await userEvent.type(box(), "One{Shift>}{Enter}{/Shift}Two");
  expect(onSubmit).not.toHaveBeenCalled();
  expect(box().value).toBe("One\nTwo");
});

test("Enter that accepts a composed word does not send", async () => {
  const onSubmit = vi.fn();
  render(<Example defaultValue="こんにちは" onSubmit={onSubmit} />);
  fireEvent.keyDown(box(), { key: "Enter", isComposing: true });
  fireEvent.keyDown(box(), { key: "Enter", keyCode: 229 });
  expect(onSubmit).not.toHaveBeenCalled();
  fireEvent.keyDown(box(), { key: "Enter" });
  expect(onSubmit).toHaveBeenCalledOnce();
});

test("empty text can't be sent by key or by button", async () => {
  const onSubmit = vi.fn();
  render(<Example onSubmit={onSubmit} />);
  await userEvent.type(box(), "  {Enter}");
  await userEvent.click(button());
  expect(button().getAttribute("aria-disabled")).toBe("true");
  expect(onSubmit).not.toHaveBeenCalled();
});

test("the button sends, and focus goes back to the text", async () => {
  const onSubmit = vi.fn();
  render(<Example onSubmit={onSubmit} />);
  await userEvent.type(box(), "Hello");
  await userEvent.click(screen.getByRole("button", { name: "Send" }));
  expect(onSubmit).toHaveBeenCalledOnce();
  expect(document.activeElement).toBe(box());
});

test("while an answer is written, the button stops it and nothing is sent", async () => {
  const onSubmit = vi.fn();
  const onStop = vi.fn();
  function Chat() {
    const [status, setStatus] = useState<"streaming" | "ready">("streaming");
    const stop = () => {
      onStop();
      setStatus("ready");
    };
    return <Example status={status} onStop={stop} onSubmit={onSubmit} />;
  }
  render(<Chat />);
  await userEvent.type(box(), "Next question{Enter}");
  expect(box().value).toBe("Next question");

  await userEvent.click(screen.getByRole("button", { name: "Stop" }));
  expect(onStop).toHaveBeenCalledOnce();
  expect(screen.getByRole("button", { name: "Send" })).toBeTruthy();
  expect(onSubmit).not.toHaveBeenCalled();
  expect(box().value).toBe("Next question");
});

test("a double click on send does not stop the answer", () => {
  const onStop = vi.fn();
  render(<Example status="submitted" onStop={onStop} />);
  fireEvent.click(button(), { detail: 2 });
  expect(onStop).not.toHaveBeenCalled();
});

test("without onStop, the button is busy instead", () => {
  render(<Example status="streaming" />);
  expect(button().getAttribute("aria-busy")).toBe("true");
  expect(screen.queryByRole("button", { name: "Stop" })).toBeNull();
});

test("works controlled", async () => {
  const onValueChange = vi.fn();
  function Controlled() {
    const [text, setText] = useState("Draft");
    return (
      <Example
        value={text}
        onValueChange={(next) => {
          onValueChange(next);
          setText(next);
        }}
      />
    );
  }
  render(<Controlled />);
  await userEvent.type(box(), "!{Enter}");
  expect(onValueChange.mock.calls).toEqual([["Draft!"], [""]]);
  expect(box().value).toBe("");
});

test("the text is in the form's data under its name", async () => {
  let sent: FormDataEntryValue | null = null;
  render(<Example onSubmit={(_, event) => (sent = new FormData(event.currentTarget).get("message"))} />);
  await userEvent.type(box(), "Hello{Enter}");
  expect(sent).toBe("Hello");
});

test("works with a form action, and clears when it is done", async () => {
  const action = vi.fn(async (data: FormData) => void data.get("message"));
  render(<Example action={action} />);
  await userEvent.type(box(), "Hello{Enter}");
  await waitFor(() => expect(box().value).toBe(""));
  expect(action).toHaveBeenCalledOnce();
  expect(action.mock.calls[0]![0].get("message")).toBe("Hello");
});

test("removing a file moves focus to the text", async () => {
  const onRemove = vi.fn();
  render(
    <PromptInput>
      <PromptInputAttachments>
        <PromptInputAttachment name="plan.pdf" onRemove={onRemove} />
        <PromptInputAttachment name="notes.txt" />
      </PromptInputAttachments>
      <PromptInputTextarea aria-label="Message" />
    </PromptInput>,
  );
  await userEvent.click(screen.getByRole("button", { name: "Remove plan.pdf" }));
  expect(onRemove).toHaveBeenCalledOnce();
  expect(document.activeElement).toBe(box());
  expect(screen.queryByRole("button", { name: "Remove notes.txt" })).toBeNull();
});

test("disabled turns off the text and the button", () => {
  render(<Example disabled defaultValue="Hello" />);
  expect(box().disabled).toBe(true);
  expect(button().getAttribute("aria-disabled")).toBe("true");
});

test("a Field around it names it and passes on its error", () => {
  render(
    <Field invalid>
      <FieldLabel>Your question</FieldLabel>
      <PromptInput>
        <PromptInputTextarea />
      </PromptInput>
      <FieldError>Write a question first.</FieldError>
    </Field>,
  );
  const text = screen.getByRole("textbox", { name: "Your question" });
  expect(text.tagName).toBe("TEXTAREA");
  expect(text.getAttribute("aria-invalid")).toBe("true");
  expect(text.getAttribute("aria-describedby")).toBe(screen.getByText(/first/).id);
});

test("sends attachments without text", async () => {
  const onSubmit = vi.fn();
  const example = (files: string[]) => (
    <PromptInput onSubmit={onSubmit}>
      <PromptInputAttachments>
        {files.map((name) => <PromptInputAttachment key={name} name={name} />)}
      </PromptInputAttachments>
      <PromptInputTextarea aria-label="Message" />
      <PromptInputSubmit />
    </PromptInput>
  );
  const { rerender } = render(example(["plan.pdf"]));
  await userEvent.click(button());
  expect(onSubmit).toHaveBeenCalledExactlyOnceWith("", expect.anything());
  rerender(example([]));
  await userEvent.type(box(), "{Enter}");
  expect(onSubmit).toHaveBeenCalledOnce();
});

test("a label in a Field finds the textarea by its own id", () => {
  render(
    <Field>
      <FieldLabel>Message</FieldLabel>
      <PromptInput>
        <PromptInputTextarea id="own" />
      </PromptInput>
    </Field>,
  );
  expect(box().id).toBe("own");
  expect([...box().labels].map((label) => label.textContent)).toEqual(["Message"]);
});
