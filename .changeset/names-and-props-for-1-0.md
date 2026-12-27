---
"@throwbackui/react": minor
---

The names and props that 1.0 will keep.

Changes that can need an update in your code:

- Input OTP: `ref` is now the first slot instead of the element around the slots, as in shadcn/ui. For the element around them, use `ref.current.closest("[data-slot=input-otp]")`.
- Input OTP: a code that is too short is no longer valid when you use `pattern`, so the form isn't sent. It already worked this way without a `pattern`.
- Prompt Input: a message with an attachment can be sent without text, so `onSubmit` can get an empty string. Check for that if your server needs text.
- Dialog: `modal={false}` no longer shows an overlay, because the page behind it can still be used. To keep it, add `<DialogPortal><DialogOverlay className="pointer-events-none" /></DialogPortal>` before DialogContent.
- Alert Dialog: the portal and the overlay have the slots `alert-dialog-portal` and `alert-dialog-overlay`. Change CSS or tests that look for `dialog-portal` or `dialog-overlay`.
- Alert: children other than an icon, AlertTitle, AlertDescription and AlertAction go below each other in the column of the text. Remove a `col-start-2` you added for that.
- Date Picker: `readDate` is no longer exported. It was never documented.
- The files that components share are in `internal`, which can't be imported.

New props:

- For text in other languages: `closeLabel` on DialogContent, DialogFooter, CommandDialog, Sidebar and Toaster, `label` on Sidebar and Toaster, `triggerLabel` and `clearLabel` on ComboboxInput, and `removeLabel` on ComboboxChip.
- Date Picker: `open`, `defaultOpen`, `onOpenChange` and `buttonVariant`. `value` and `defaultValue` can be `null`.
- Message Scroller and Tool export their types, such as `MessageScrollerScrollOptions` and `ToolState`.

Fixes:

- A `ref` on CommandItem, VoiceWave or Confirmation no longer breaks it.
- Slider and Separator take a size from `className`, such as `w-48` or `self-center`.
- `className` is kept together with `render` on AlertDialogCancel, ToolbarInput, NumberFieldGroup, NumberFieldIncrement and NumberFieldDecrement.
- Prompt Input: an `id` on the textarea keeps its FieldLabel connected.
- Toggle Group: `onValueChange` is typed with every value, and not only with those in `defaultValue`.
- Tool: a state it doesn't know, or a BigInt in the output, no longer throws. An empty output shows nothing.
- Field: `validate` and `validationMode` on a choice inside a named Field no longer end up in the HTML.
- New slots: `toast-icon`, `hover-card-portal`, `window-close`, `window-minimize` and `window-zoom`.
