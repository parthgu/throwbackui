import type { ComponentMeta } from "../../meta";

export default {
  title: "Input OTP",
  group: "Forms",
  description: "An input for a one-time code, with a box for each character.",
  use: [
    "For a code from a text message, an email or an authenticator app.",
    "For a short PIN or an invite code with a fixed length.",
  ],
  avoid: [
    "For a password, or a code whose length varies, use Input.",
    "For an amount, use Number Field.",
    "For more than eight characters, use Input. Separate boxes make a long code harder to check.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "separator", title: "With a separator", description: "Put the slots in two groups with an InputOTPSeparator between them." },
    { name: "letters", title: "Letters and digits", description: "`validationType` sets the allowed characters. `normalizeValue` changes them as the user types, here to capitals." },
    { name: "form", title: "In a form", description: "Pasting a code fills all the slots. Add `autoSubmit` to submit the form when the last one is filled." },
    { name: "disabled", title: "Disabled" },
  ],
  anatomy: `<InputOTP maxLength={6}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>`,
  customize: [
    { text: "Change the size of the slots. They shrink when there isn't enough room.", code: `<InputOTPSlot index={0} className="size-12 text-xl" />` },
    { text: "Separate the slots with a gap instead of joining them.", code: `<InputOTPGroup className="gap-2 *:ms-0! *:rounded-(--tb-radius-field)!">…</InputOTPGroup>` },
  ],
  keyboard: [
    ["Tab", "Moves into the code, and then out of it."],
    ["Left, Right", "Move to the previous or next slot."],
    ["Home, End", "Move to the first slot, or to the first empty one."],
    ["Backspace", "Clears the slot and moves back."],
    ["Delete", "Clears the slot. The characters after it move up."],
  ],
  accessibility: [
    "It needs a label. Use a `FieldLabel`, or `aria-label` or `aria-labelledby` on `InputOTP`.",
    "Every slot is an input. The first one has the label of the code, and the others are named by their position, such as Character 2 of 6. Set an `aria-label` on a slot to translate it.",
    "Help text and errors of a Field describe the first slot, and every slot that is invalid. A code that is too short breaks its pattern, so use `<FieldError match=\"patternMismatch\">` for that message.",
    "Phones offer the code from a text message, because `autoComplete` is `one-time-code`.",
    "Let people ask for a new code, and give them enough time to enter it.",
  ],
  props: {
    InputOTP: [
      ["value", "The controlled code. Use it with `onChange`."],
      ["defaultValue", "The initial code, when uncontrolled."],
      ["validationType", "The allowed characters. A `pattern` replaces it."],
      ["normalizeValue", "Changes the text as it is typed or pasted, for example to capitals."],
      ["mask", "Hides the characters, as in a password."],
      ["autoSubmit", "Submits the form when the last slot is filled."],
      ["name", "The name of the value in a form."],
      ["disabled", "Disables all the slots."],
    ],
  },
  shadcn: {
    page: "input-otp",
    differences: [
      "It uses Base UI instead of the `input-otp` package. The parts and the main props are the same. `render`, `pasteTransformer` and `pushPasswordManagerStrategy` don't exist, and `normalizeValue` changes pasted text.",
      "Without a `pattern` it only accepts digits.",
      "`ref` is the first slot, and the ref of a slot is an input too. There is no `placeholder`, `textAlign` or `data-active`.",
      "Every slot is a real input, and the slots are 40 px.",
    ],
  },
  baseUi: "otp-field",
  related: ["input", "field", "number-field"],
} satisfies ComponentMeta;
