<!-- Written by scripts/skill.mjs from the meta file of each component. Don't edit it. -->

# Which component to use

Each name is also the import path and the page name: `button` is `@throwbackui/react/button` and `https://throwbackui.com/docs/components/button.md`.

## Buttons

### Button (`button`)

Runs an action. The default variant is glossy blue, for the main action on a page.

Use it when:

- For actions, such as saving, sending, deleting or opening a dialog.
- Use the default variant for the main action, once per view. Use secondary or outline for the rest.
- Use destructive only for deleting, or for something that can't be undone.
- Use ghost or link in dense layouts, such as toolbars and tables.

When to use something else:

- To go to another page, style a link with `buttonVariants` so it is still a link.
- To switch a setting on or off, use Switch.
- To pick one of a few options, use Segmented Control.

### Button Group (`button-group`)

Groups related buttons, inputs and selects into one connected control.

Use it when:

- For two to four actions on the same item, such as Reply, Forward and Archive.
- For a split button, such as Publish with an arrow that opens more options.
- To join a button to an input, such as an email field and Subscribe.
- To add a fixed prefix or suffix to an input, such as https:// or kg. Use ButtonGroupText.

When to use something else:

- For items that stay switched on, such as bold and italic, use Toggle Group.
- To pick exactly one option, use Segmented Control.
- For unrelated actions, such as Cancel and Save, use separate buttons with a gap.
- For more than four actions, use Dropdown Menu. The group stays on one line, so a long one doesn't fit on a phone.

### Toggle (`toggle`)

A button that stays pressed until you press it again.

Use it when:

- For one option that is on or off and applies right away, such as bold, mute, pin or favorite.
- In a toolbar, where an icon has to show whether something is on.

When to use something else:

- For several related toggles, such as bold, italic and underline, use Toggle Group.
- For a setting with a label beside it, such as email notifications, use Switch.
- In a form that is submitted later, use Checkbox. A Toggle doesn't submit a value.
- For a button that does something once, use Button.

### Toggle Group (`toggle-group`)

A set of buttons that can be toggled on and off.

Use it when:

- For several options that can be on at the same time and apply right away, such as text formatting or filters. Add `multiple`.
- For a choice that can be cleared again, such as a helpful or not helpful rating.
- For two to seven options with short labels or icons.

When to use something else:

- When exactly one option is always selected, such as day, week or month, use Segmented Control. A Toggle Group can have nothing selected.
- In a form that is submitted later, or when each option needs a sentence of explanation, use Radio Group for one answer and Checkbox for several.
- For one setting that is on or off, use Switch.
- For buttons that do something and don't stay on, use Button Group.
- To switch between parts of a page, use Tabs.

## Forms

### Checkbox (`checkbox`)

Turns an option on or off, or picks several options from a list.

Use it when:

- To accept something or turn on an option in a form that is submitted later.
- To pick any number of options from a short list. Use CheckboxGroup.
- To select everything in a list at once, with a `parent` checkbox above it.

When to use something else:

- For a setting that changes right away, use Switch.
- To pick exactly one of several options, use Radio Group.
- To pick from a long list, use Select with `multiple`.

### Field (`field`)

Groups a form control with its label, help text and error message.

Use it when:

- For every form control that needs a visible label.
- Use FieldGroup to stack several fields, and FieldSet with FieldLegend for related ones, such as the parts of an address.
- Put a Field inside a FieldLabel to make a choice card, where the whole card is clickable.
- Give each Field a `name` and wrap them in Base UI's Form to get validation, error messages and focus on the first invalid field.

When to use something else:

- For a search box in a toolbar, use Input with an `aria-label`.
- To put content in a box that is not a form control, use Card.
- For a message about the whole page or a finished action, use Toast.

### Input (`input`)

A single-line text field.

Use it when:

- For a single line of text, such as a name, an email address, a password, a number or a search.
- For file uploads, with `type="file"`.
- Set the right `type`, such as `email`, `tel` or `url`, so phones show the right keyboard. Add `autoComplete` so browsers can fill it in.

When to use something else:

- For more than one line of text, use Textarea.
- For a fixed list of options, use Select, Radio Group or Segmented Control.
- For a date, use Date Picker. People can type in it too.
- For a message to a chat or an assistant, use Prompt Input.

### Input Group (`input-group`)

An input or textarea with icons, text or buttons inside the same box.

Use it when:

- To put an icon in an input, such as a magnifying glass in a search field.
- To show a unit, a currency or part of a web address next to what the user types.
- For a small action on the value, such as showing a password, clearing a search or applying a code.
- For a textarea with a row of buttons or a character counter under it.

When to use something else:

- To join a full-size button to an input, such as an email field and Subscribe, use Button Group.
- For a number with minus and plus buttons, use Number Field.
- For a message to a chat or an assistant, use Prompt Input.
- For an input with nothing in it but text, use Input.

### Input OTP (`input-otp`)

An input for a one-time code, with a box for each character.

Use it when:

- For a code from a text message, an email or an authenticator app.
- For a short PIN or an invite code with a fixed length.

When to use something else:

- For a password, or a code whose length varies, use Input.
- For an amount, use Number Field.
- For more than eight characters, use Input. Separate boxes make a long code harder to check.

### Number Field (`number-field`)

An input for a number, with buttons to change it step by step.

Use it when:

- For an amount that people often change by a little, such as guests, copies or seats.
- For a price, a percentage or a measurement. It formats the number for the user's language.
- In settings and design tools, where dragging a label to change a number is quicker than typing.

When to use something else:

- For digits that aren't an amount, such as a phone number, a card number or a postcode, use Input with `inputMode="numeric"`.
- For a one-time code, use Input OTP.
- When the exact number doesn't matter, such as volume, use Slider.
- For a choice between a few fixed numbers, use Segmented Control or Select.

### Radio Group (`radio-group`)

Picks one option from a short list.

Use it when:

- To choose one of two to six options, when it helps to see them all.
- When each option needs a line of explanation. Use choice cards for that.

When to use something else:

- To switch what a page shows, use Segmented Control or Tabs.
- For more than about six options, use Select.
- To pick several options, use Checkbox.
- For a single yes or no question, use Checkbox.

### Textarea (`textarea`)

A multi-line text field that grows as you type.

Use it when:

- For text that can be longer than one line, such as a comment, a description or an address.
- Set `rows` to the number of lines you expect. The size of the box hints at how much to write.

When to use something else:

- For a short answer such as a name or an email address, use Input.
- For a message to an AI assistant, use Prompt Input.

## Controls

### Segmented Control (`segmented-control`)

Switches between a few options, with a sliding thumb.

Use it when:

- To pick exactly one of two to five options.
- When the choice changes the page right away, such as day, week and month views, or monthly and yearly prices.
- When the options have short labels of one or two words, or icons.

When to use something else:

- To switch between parts of a page that each have their own content, use Tabs.
- For more than five options, or long names, use Select or Radio Group.
- To turn one thing on or off, use Switch.
- To pick several options at once, use Toggle Group or Checkbox.
- For buttons that each do something, use Button Group.

### Slider (`slider`)

Picks a number or a range by dragging.

Use it when:

- When an approximate value is fine and the user can see or hear the result, such as volume, zoom or brightness.
- To filter by a range, such as a lowest and highest price. Pass two values.
- Show the value next to the label when the exact number matters.

When to use something else:

- To enter an exact number, such as a quantity or an amount of money, use Input with `type="number"`.
- To pick one of a few named steps, use Segmented Control.
- To turn something on or off, use Switch.

### Switch (`switch`)

Turns a setting on or off.

Use it when:

- For settings that apply right away, without a Save button, such as notifications or sync.
- For a choice between on and off. Write a label that makes sense in both states.
- Use the small size in dense layouts, such as side panels and table rows.

When to use something else:

- To agree to terms, or to pick several items from a list, use Checkbox.
- To choose between two named options, such as monthly and yearly, use Segmented Control.
- To start an action, use Button.

### Toolbar (`toolbar`)

A bar of buttons, toggles and menus that act on the same content.

Use it when:

- For the actions of an editor, a canvas, a file list or a message.
- To combine different controls, such as toggles, a select and buttons, in one bar with one tab stop.
- Use the flat variant inside a Card or a Window, and in dense screens.

When to use something else:

- For two to four buttons that belong together, use Button Group.
- For links to the pages of a site, use a `<nav>` with links.
- To switch between views of the same content, use Tabs or Segmented Control.
- For a list of actions that opens from one button, use Dropdown Menu.

## Pickers

### Calendar (`calendar`)

A month view for picking one date, several dates or a range.

Use it when:

- When seeing the whole month helps, for example to check weekdays, availability or the length of a stay.
- When the calendar should stay visible, next to a list of time slots or a booking summary.
- To pick several separate days, which Date Picker doesn't support.

When to use something else:

- For a date in a form, use Date Picker. It takes up less space, and people can type the date.
- For a date people already know, such as a date of birth, use Date Picker so they can type it.
- For a few preset periods, such as this week or this month, use Segmented Control.

### Date Picker (`date-picker`)

A date input with a calendar popup, for a single date or a range.

Use it when:

- For a date in a form, such as a due date, a delivery day or a date of birth.
- For a start and end date, such as a stay or a reporting period. Use `mode="range"`.
- When people may already know the date. They can type it instead of using the calendar.

When to use something else:

- To pick several separate days, use Calendar with `mode="multiple"`.
- When the calendar should always be in view, use Calendar.
- For a few preset periods, such as the last 7 or 30 days, use Segmented Control or Select.
- For a time, use Input with `type="time"`. Date Picker only handles whole days.

### Select (`select`)

Picks one option from a dropdown list.

Use it when:

- To pick one of about five or more known options, such as a role, a country or a time zone.
- Next to inputs in a form. It has the same height, corners and border.
- Use the small size in toolbars and above tables.

When to use something else:

- For two to four short options, use Segmented Control, so all of them are visible.
- When each option needs a sentence of explanation, use Radio Group.
- To run an action from a list, such as rename or delete, use Dropdown Menu.
- To pick a date, use Date Picker.

## Overlays

### Dialog (`dialog`)

A modal window for a short task or a confirmation.

Use it when:

- For a short task that has to be finished before going on, such as renaming a file.
- To confirm a destructive action. Name the item in the title.
- Put the main action last in the footer, and label it with a verb, such as Delete project.

When to use something else:

- For a few details next to a button, use Popover.
- For a list of actions, use Dropdown Menu.
- To confirm that something worked, use Toast, which doesn't interrupt the user.
- For the main menu on a phone, use Mobile Menu.
- For a long form or several steps, use a page with its own URL.

### Popover (`popover`)

A small panel that opens next to a button.

Use it when:

- For something small that belongs to a button, such as a short form, a few filters or more details.
- When people still need to see the page behind it.
- When the content is interactive, which a tooltip can't be.

When to use something else:

- For a list of actions, use Dropdown Menu. It has the right keyboard behavior and roles.
- To choose one value from a list, use Select.
- To label an icon button, use Tooltip.
- For a long form, or a decision the user has to make first, use Dialog.
- For a date, use Date Picker. It is a Popover with a Calendar already inside.

### Toast (`toast`)

A short notification that disappears by itself.

Use it when:

- To confirm something that isn't visible on the page, such as a copied link or a sent invitation.
- To offer Undo right after an action, instead of asking for confirmation first.
- To show the progress and result of a background task, with `toast.promise`.

When to use something else:

- For form errors, show the message next to the field. A toast may disappear before the user has fixed the problem.
- For something that needs a decision, use Dialog.
- When the result is already visible on the page, show nothing.
- Don't put the only way to do something in a toast, because it disappears.

### Tooltip (`tooltip`)

A small label that appears on hover or keyboard focus.

Use it when:

- To show the name of an icon button.
- To show a keyboard shortcut.
- Keep it to a few words.

When to use something else:

- Don't put essential information in a tooltip. Touch screens don't show it.
- For more than one line, or for anything with a link or a button in it, use Popover.
- To explain a field, write the text under the field.
- A button with a text label rarely needs one.

## Menus

### Dropdown Menu (`dropdown-menu`)

A menu of actions or settings that opens from a button.

Use it when:

- For secondary actions, behind an icon button or a labeled button.
- For account links, such as profile, billing and sign out.
- For view settings that can be turned on and off.

When to use something else:

- To pick a value in a form, use Select.
- For two to five choices that fit on the page, use Segmented Control or Radio Group.
- For text, fields or anything else that is not a list of actions, use Popover.
- Don't hide the main action of a page in a menu. Use Button.

## Navigation

### Accordion (`accordion`)

A list of headings that expand to show their content.

Use it when:

- For FAQs and other lists where people only need one or two of the answers.
- For extra details that would make a page too long, such as delivery and returns on a product page.
- For groups of settings or filters in a sidebar.

When to use something else:

- When most people need all of the text, show it under normal headings.
- When the parts are equally important and only one is needed at a time, use Tabs.
- For a list of actions, use Dropdown Menu.
- Don't put an accordion inside another one. Give the part its own page.

### Mobile Menu (`mobile-menu`)

A full-screen navigation menu for phones, built from tiles.

Use it when:

- For site or app navigation that doesn't fit in the header on a phone.
- Use a tall tile for the most important page, pill or default tiles for the rest, and a primary tile at the end for the main action.
- Show it on small screens only. Add `md:hidden` to the trigger and show normal links on larger screens.

When to use something else:

- For the links in a header on a wide screen, use plain links.
- For a short list of actions on one thing, use Dropdown Menu.
- To ask a question or show a form on top of the page, use Dialog.
- To switch between two to five views of the same page, use Tabs.

### Tabs (`tabs`)

Switches between sections of content in the same place.

Use it when:

- To split related content into sections when people only need one at a time, such as details, shipping and returns.
- Use the default variant for a small part of a page, such as a card or a panel.
- Use the `line` variant for the main sections of a page.

When to use something else:

- To choose a value or change how one list is shown, use Segmented Control. Tabs always have panels.
- When people need to compare or read all of the content, show it under headings or use Accordion.
- When each part has its own URL, use links in a `<nav>`.
- For steps that have to be done in order, use a page for each step.

## Layout

### Card (`card`)

A container for related content, such as text, a form, an image or a stat.

Use it when:

- To group related content, such as a plan, an invoice or a set of settings.
- For a grid of similar items, such as stats, products or articles.
- Put actions that apply to the whole card in the footer.

When to use something else:

- If the whole thing is one link or button, use Tile. A Card isn't clickable.
- For a grid of features or a menu, use Tile.
- For something that opens on top of the page, use Popover or Dialog.
- Don't put a Card inside a Card. Use a divider or spacing instead.

### Tile (`tile`)

A large button or link, in three sizes.

Use it when:

- For a few large links or actions, such as on a home screen, a dashboard or a phone menu.
- When you need targets that are easy to tap.
- Combine different sizes in a grid with a 6 px gap (`gap-1.5`).
- Use the primary variant for the main action, at most once per group.

When to use something else:

- For an action in a form, a toolbar or a dialog, use Button.
- For text, forms or anything longer than two lines, use Card.
- For a full screen menu on a phone, use Mobile Menu. Its tiles also close the menu.
- To pick one of a few options, use Segmented Control or Radio Group.

### Window (`window`)

A panel with a title bar and optional red, yellow and green dots.

Use it when:

- To frame something that works like a small app, such as an editor, a chat, a preview or a file list.
- On a landing page, to give plans, screenshots or code samples a retro frame.
- For a panel on the page that the user can close or minimize. Add `onClose` or `onMinimize`.

When to use something else:

- For plain content, such as a form or a stat, use Card.
- For something that opens on top of the page and needs an answer, use Dialog. A Window doesn't move focus or block the page.
- In settings and tables, use the flat variant or a Card.
- Don't put a Window inside a Window.

## Feedback

### Spinner (`spinner`)

Shows that something is loading.

Use it when:

- When something takes longer than about a second and you can't tell how long.
- Put it where the result will appear, or next to a short message.
- Inside a Badge or a line of text, to show that one item is still in progress.

When to use something else:

- For a loading button, use the `loading` prop of Button. It shows the same spinner.
- If you know the progress, show it, for example "3 of 10 files".
- For something nearly instant, show nothing. A spinner that only flashes makes it feel slower.

## Data display

### Avatar (`avatar`)

A round profile picture for a person or team, with initials as a fallback.

Use it when:

- To show who wrote, owns or belongs to something.
- Use AvatarGroup to show the members of a project or chat. After about four, show a count for the rest.
- Always add an AvatarFallback, in case the image is missing or slow to load.

When to use something else:

- For a photo that should be viewed in detail, use a normal `<img>`.
- For a status without a person, use Badge.
- To make it open something, put it inside a Button or a link, so it can be reached with the keyboard.

### Badge (`badge`)

A small label for a status, count or category.

Use it when:

- To show a status in a list or card, such as Paid, Draft or Late.
- To show a count, such as the unread messages in a folder.
- Use destructive only for problems that need attention.
- Use secondary or outline when there are many badges on the page, so the blue ones still stand out.

When to use something else:

- To start an action or switch a filter on, use Button. A badge doesn't look clickable.
- For a sentence, write normal text. A badge holds one to three words.
- To pick one of a few options, use Segmented Control.

## AI

### Bubble (`bubble`)

A chat message bubble, with variants for sent and received messages.

Use it when:

- For conversations between people, with support or with an AI assistant.
- Use the default variant with `align="end"` for the current user, and secondary for replies.
- Use ghost for long assistant answers with headings, lists or code.
- Use destructive for a message that failed to send, and explain what happened next to it.

When to use something else:

- For the text box, use Prompt Input.
- For a short notification, such as "Saved", use Toast.
- For a note about a control, use Tooltip.
- For content that isn't a message, use Card.

### Prompt Input (`prompt-input`)

A text box for chat and AI apps, with a button to send a message or stop the response.

Use it when:

- For AI assistants and chats, where Enter sends and messages can be long.
- Pass `status` and `onStop` so the user can stop a response while it streams.
- Put secondary buttons in the footer, such as attaching a file or picking a model. Use the ghost variant for them.

When to use something else:

- For a search or a single line in a form, use Input.
- For long text in a form, where Enter should make a new line, use Textarea.
- For the messages themselves, use Bubble.
