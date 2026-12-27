---
"@throwbackui/react": minor
---

Fixes for people who use a keyboard or a screen reader:

- A form reset no longer takes the focus out of Checkbox, Radio Group, Switch, Slider, Segmented Control, Select, Combobox, Number Field and Input OTP. React resets a form by itself after a form action. A control that names its form with `form` is reset too.
- Drawer: with `snapPoints`, everything can be scrolled into view without dragging. The arrow keys scroll a long text as soon as it opens.
- Sidebar: the trigger has `aria-expanded` and gets the focus when the shortcut closes the sidebar from the inside. The Close button on phones is visible while it has focus.
- Popover: there is a new part, `PopoverClose`. A `modal` popover needs it to keep the keyboard inside.
- Toast: closing the last toast gives the focus back, also to someone who reached it with Tab. A toast with only a description has a name.
- Command: `data-checked` sets `aria-checked`. Remove hidden text that says the same, or it is read twice.
- Input OTP: the help text and error of a Field describe the slots. `aria-labelledby`, and an `aria-label` on the first slot, name the first slot.
- Combobox: in a Field, the arrow button is called "Show options" again. A chip is a `group`.
- Calendar and Date Picker: the arrow keys follow `DirectionProvider`.
- Voice Wave can be named with `aria-labelledby`, and ConfirmationTitle can have an `id`.
- Tool: JSON keeps its direction in a right-to-left page.
- Message Scroller: the browser no longer logs "ResizeObserver loop completed with undelivered notifications" while text streams in. The text stays in place when something above a new question gets smaller, and Shift + Space stops following a response. The space below a new question is now a bottom margin on the content instead of a minimum height.
- Reasoning: when it closes by itself, focus moves from the text to the trigger.
- Confirmation: the description describes the group.
- Table: a table that scrolls sideways is a region with the name of the table.
