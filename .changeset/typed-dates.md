---
"@throwbackui/react": patch
---

Date Picker reads a date as soon as it is completely typed, instead of when the input loses focus. Before, an error in the form went away while the submit button was being pressed. The button moved, and the click was lost.

`onValueChange` is now called while typing, once the date is complete. A date that more digits could still change, such as `12/25/20`, is read when the input loses focus.
