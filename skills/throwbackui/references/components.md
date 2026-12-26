<!-- Written by scripts/skill.mjs from the meta file of each component. Don't edit it. -->

# Which component to use

Each name is also the import path and the page name: `button` is `@throwbackui/react/button` and `https://throwbackui.com/docs/components/button.md`.

## Buttons

### Button (`button`)

Starts an action. The default is the one glossy blue button for the main action.

Use it when:

- The person presses it to do something: save, send, delete or open a dialog.
- Use the default blue for the main action, once per view. Everything next to it is secondary or outline.
- Use destructive only for deleting or for something that can't be undone.
- Use ghost or link in toolbars, tables and other crowded places, where shine turns into noise.

Use something else:

- To go to another page, style a link with `buttonVariants` so it stays a real link.
- To switch a setting on or off, use Switch.
- To pick one of a few options, use Segmented Control.

### Button Group (`button-group`)

Joins buttons, inputs and selects that belong together into one shape.

Use it when:

- Two to four buttons act on the same thing, such as Reply, Forward and Archive for one message.
- A button has a second button for more choices next to it, such as Publish and an arrow.
- A button acts on the field next to it, such as an email field and Subscribe.
- A field needs a fixed text in front of it or after it, such as https:// or kg. Use ButtonGroupText.

Use something else:

- For items that stay switched on, such as bold and italic, use Toggle Group.
- To pick exactly one option, use Segmented Control.
- For actions that have nothing to do with each other, such as Cancel and Save, use separate buttons with a gap.
- For more than four actions, use Dropdown Menu. The group stays on one line, so a long one doesn't fit on a phone.

### Toggle Group (`toggle-group`)

A set of buttons that stay pressed in. Any number of them can be on, or none.

Use it when:

- Several options can be on at the same time, and they take effect at once: bold, italic and underline, or filters above a list. Add `multiple`.
- One option can be on, and pressing it again turns it off: helpful or not helpful.
- The options are short, a word or an icon, and there are two to seven of them.

Use something else:

- When exactly one option is always chosen, such as day, week or month, use Segmented Control. Toggle Group can end up with nothing chosen.
- When the choice is part of a form that is sent later, or when the options need a sentence each, use Radio Group for one answer and Checkbox for several.
- For one setting that is on or off, use Switch.
- For buttons that do something and don't stay on, use Button Group.
- To switch between parts of a page, use Tabs.

## Forms

### Checkbox (`checkbox`)

Says yes or no to one thing, or picks any number of things from a list.

Use it when:

- The person agrees to something or turns on an option, and it counts once the form is sent.
- The person can pick none, one or several things from a short list. Use CheckboxGroup for that.
- A checkbox above a list picks everything in it at once. Mark it with `parent`.

Use something else:

- For a setting that changes right away, use Switch.
- To pick exactly one of several options, use Radio Group.
- To pick from a long list, use Select with `multiple`.

### Field (`field`)

Puts a label, help text and an error message around one form control, and links them to it.

Use it when:

- Any control in a form that needs a visible label. That is almost every one.
- Use FieldGroup to stack several fields, and FieldSet with FieldLegend when they belong together, such as the parts of an address.
- Put a Field inside a FieldLabel to make a choice card, where the whole card can be pressed.
- Give each Field a `name` and put them in Base UI's Form to get checking, messages and focus on the first problem.

Use something else:

- For a search box in a toolbar, use Input with an `aria-label`.
- To put content in a box that is not a form control, use Card.
- For a message about the whole page or a finished action, use Toast.

### Input (`input`)

A flat, white text field with a clear edge.

Use it when:

- The person types one short line: a name, an email address, a password, a number or a search.
- They pick a file from their device. Set `type="file"`.
- Set the `type` that fits, such as `email`, `tel` or `url`, so phones show the right keyboard. Add `autoComplete` so the browser can fill it in.

Use something else:

- For more than one line of text, use Textarea.
- For one of a fixed list of answers, use Select, Radio Group or Segmented Control.
- For a date, use Date Picker. People can type in it too.
- For a message to a chat or an assistant, use Prompt Input.

### Radio Group (`radio-group`)

Picks exactly one option from a short list that is always visible.

Use it when:

- The person has to choose one of two to six options, and seeing them all helps.
- The options need a line of explanation each. Use choice cards for that.

Use something else:

- To switch what a page shows, use Segmented Control or Tabs.
- For more than about six options, use Select.
- To pick several options, use Checkbox.
- For a single yes or no, use Checkbox.

### Textarea (`textarea`)

A text field for more than one line. It grows with what is written in it.

Use it when:

- The answer can be longer than one line: a comment, a description or an address.
- Set `rows` to the number of lines you expect, because the size of the box tells people how much to write.

Use something else:

- For a short answer such as a name or an email address, use Input.
- For a message to an AI assistant, use Prompt Input.

## Controls

### Segmented Control (`segmented-control`)

Picks one of a few options with a sliding white thumb.

Use it when:

- The person picks exactly one of two to five options, and it helps to see all of them.
- The choice changes what is on the screen right away: a day, week or month view, or monthly and yearly prices.
- The options have short names of one or two words, or icons.

Use something else:

- To switch between parts of a page that each have their own content, use Tabs.
- For more than five options, or long names, use Select or Radio Group.
- To turn one thing on or off, use Switch.
- To pick several options at once, use Toggle Group or Checkbox.
- For buttons that each do something, use Button Group.

### Slider (`slider`)

Picks a number, or a range, by dragging a silver handle along a groove.

Use it when:

- The person feels their way to the right amount, and sees or hears the result: volume, zoom or brightness.
- Use two values to filter by a range, such as the lowest and the highest price.
- Show the value next to the label when the exact number matters.

Use something else:

- To enter an exact number, such as a quantity or an amount of money, use Input with `type="number"`.
- To pick one of a few named steps, use Segmented Control.
- To turn something on or off, use Switch.

### Switch (`switch`)

Turns one thing on or off. The groove fills with glossy blue when it is on.

Use it when:

- A setting changes right away, without a Save button: notifications, sync or a grid on a canvas.
- The choice is between on and off, and the label still makes sense when it is off.
- Use the small size in side panels, table rows and other crowded places.

Use something else:

- To agree to terms, or to pick several items from a list, use Checkbox.
- To choose between two named options, such as monthly and yearly, use Segmented Control.
- To start an action, use Button.

## Pickers

### Calendar (`calendar`)

A month of days for picking one date, several or a range.

Use it when:

- The month itself helps with the choice, such as when weekdays, free days or the length of a stay matter.
- The calendar stays on the page, next to a list of time slots or a booking summary.
- People pick several separate days, which Date Picker can't do.

Use something else:

- For a date in a form, use Date Picker. It takes one line, and people can type.
- For a date people know by heart, such as a date of birth, use Date Picker so they can type it.
- For a choice between a few set periods, such as this week or this month, use Segmented Control.

### Date Picker (`date-picker`)

A text box for a date or a range, with a calendar to pick from.

Use it when:

- A form needs a date: a due date, a delivery day or a date of birth.
- A form needs a start and an end, such as a stay or a report period. Use `mode="range"`.
- People may know the date by heart. They can type it, and the calendar is there if they don't.

Use something else:

- To pick several separate days, use Calendar with `mode="multiple"`.
- When the calendar should always be in view, use Calendar.
- For a choice between a few set periods, such as the last 7 or 30 days, use Segmented Control or Select.
- For a time, use Input with `type="time"`. Date Picker only knows whole days.

### Select (`select`)

Picks one option from a list that opens from a field. The button looks like an Input.

Use it when:

- The person picks one of about five or more options, and the list is known in advance: a role, a country or a time zone.
- It sits in a form next to Inputs. It has the same height, corners and edge, so they line up.
- Use the small size in toolbars and above tables.

Use something else:

- For two to four short options, use Segmented Control, so all of them can be seen at once.
- When each option needs a sentence of explanation, use Radio Group.
- To run an action from a list, such as rename or delete, use Dropdown Menu.
- To pick a date, use Date Picker.

## Overlays

### Dialog (`dialog`)

A flat white panel over the page, for one short task or question.

Use it when:

- The person has to finish or answer something before they go on, such as renaming a file.
- Ask before deleting something that can't be brought back. Repeat what will be deleted in the title.
- Put the main action last in the footer, with a word that says what it does: Delete project, not OK.

Use something else:

- For a few details next to a button, use Popover.
- For a list of actions, use Dropdown Menu.
- To say that something worked, use Toast, which doesn't interrupt.
- For the main menu on a phone, use Mobile Menu.
- For a long form or several steps, make a page. It can be linked to and survives a reload.

### Popover (`popover`)

A flat panel that opens next to a button.

Use it when:

- A button opens something small that belongs to it: a short form, a few filters or more details.
- People still need to see the page behind it while it is open.
- The content has something to press or type in. A tooltip can't hold that.

Use something else:

- For a list of actions, use Dropdown Menu. It has the right keys and roles for one.
- To choose one value from a list, use Select.
- For a few words that explain an icon, use Tooltip.
- For a long form, or a decision that has to be made before going on, use Dialog.
- For a date, use Date Picker. It is a Popover with a Calendar already inside.

### Toast (`toast`)

A short message about something that just happened, which goes away by itself.

Use it when:

- Confirm something that is not visible on the page, such as a copied link or a sent invitation.
- Offer Undo right after an action, instead of asking for confirmation before it.
- Follow a task in the background from start to finish with `toast.promise`.

Use something else:

- For a mistake in a form, show the text next to the field. A toast is gone before it is fixed.
- For something that needs an answer, use Dialog.
- When the result is already visible on the page, show nothing.
- Don't put the only way to do something in a toast, because it disappears.

### Tooltip (`tooltip`)

A small label that appears when you point at a control or move to it with the keyboard.

Use it when:

- Show the name of a button that only has an icon.
- Add the keyboard shortcut of a button.
- Keep it to a few words.

Use something else:

- Never make it the only place where something is said. Touch screens don't show it, so put anything people need on the page.
- For more than one line, or for anything with a link or a button in it, use Popover.
- To explain a field, write the text under the field.
- A button with a text label rarely needs one.

## Menus

### Dropdown Menu (`dropdown-menu`)

A list of actions or settings that opens from a button.

Use it when:

- Keep actions that are used less often out of sight, behind a button with an icon or a name.
- Collect the links of an account: profile, billing and signing out.
- Let people turn settings of a view on and off without leaving it.

Use something else:

- To pick a value in a form, use Select.
- For two to five choices that fit on the page, use Segmented Control or Radio Group.
- For text, fields or anything else that is not a list of actions, use Popover.
- Don't hide the main action of a page in a menu. Use Button.

## Navigation

### Accordion (`accordion`)

A list of headings that open to show the text under them.

Use it when:

- A list of questions and answers, where most people need one or two of the answers.
- Extra details that would make a page too long, such as delivery and returns on a product page.
- Groups of settings or filters in a narrow column.

Use something else:

- When most people need all of the text, show it under normal headings.
- When the parts are equally important and only one is needed at a time, use Tabs.
- For a list of actions, use Dropdown Menu.
- Don't put an accordion inside another one. Give the part its own page.

### Mobile Menu (`mobile-menu`)

A full screen phone menu made of tiles.

Use it when:

- A site or an app has more places to go than fit in the header on a phone.
- Give the most important page a tall tile, the everyday ones a pill or a default tile, and the main action a primary tile at the end.
- Show it on small screens only. Add `md:hidden` to the trigger and show normal links from that width up.

Use something else:

- For the links in a header on a wide screen, use plain links.
- For a short list of actions on one thing, use Dropdown Menu.
- To ask a question or show a form on top of the page, use Dialog.
- To switch between two to five views of the same page, use Tabs.

### Tabs (`tabs`)

Shows one part of a page at a time, with a row of labels to switch between the parts.

Use it when:

- A page has a few parts about the same thing, and people need one of them at a time: details, shipping and returns.
- Use the default groove for a small part of a page, such as a card or a panel.
- Use the `line` variant for the main sections of a page with a lot of content. It is flat.

Use something else:

- To choose a value or change how one list is shown, use Segmented Control. Tabs always come with panels.
- When people need to compare the parts or read all of them, show them below each other with headings, or use Accordion.
- When each part has its own address, use links in a `<nav>`.
- For steps that have to be done in order, use a page for each step.

## Layout

### Card (`card`)

A flat white surface that keeps one subject together: text, a form, a picture or a number.

Use it when:

- Content about one thing needs an edge around it, such as a plan, an invoice or a group of settings.
- Several of the same kind sit next to each other in a grid, such as stats, products or articles.
- Use the footer for the actions that belong to everything in the card.

Use something else:

- If the whole thing is one link or button, use Tile. A Tile is small, made of glass and pressed. A Card is flat, holds content and is never pressed itself.
- For a grid of features or a menu, use Tile.
- For something that opens on top of the page, use Popover or Dialog.
- Don't put a Card inside a Card. Use a line or some space instead.

### Tile (`tile`)

A large glass link or button in three sizes: pill, default and tall.

Use it when:

- A screen has a few large places to go or things to do, like a home screen, a dashboard or a phone menu.
- You want targets that are easy to hit with a thumb.
- Put tiles of different sizes close together in a grid, with 6 px between them (`gap-1.5`).
- Use primary for the one main action in the group, and at most once.

Use something else:

- For an action in a form, a toolbar or a dialog, use Button.
- For text, forms or anything longer than two lines, use Card. It is flat and easier to read.
- For a full screen menu on a phone, use Mobile Menu. Its tiles also close the menu.
- To pick one of a few options, use Segmented Control or Radio Group.

## Feedback

### Spinner (`spinner`)

Shows that something is loading when there is no way to tell how long it takes.

Use it when:

- Something takes longer than about a second, and you don't know when it ends.
- Put it where the result will appear, or next to the words that say what is happening.
- Put it inside a Badge or a line of text for one thing that is still working.

Use something else:

- For a button that is working, use the `loading` prop of Button. It draws the same spinner.
- If you know how far along it is, say so, for example "3 of 10 files".
- For something that is nearly instant, show nothing. A spinner that flashes makes it feel slower.

## Data display

### Avatar (`avatar`)

A round picture of a person or a team, with initials when there is no picture.

Use it when:

- A person or a team is shown next to what they wrote, own or are part of.
- Use AvatarGroup to show who is in a project or a chat, with a count when there are more than about four.
- Always add an AvatarFallback, because a picture can be missing or slow.

Use something else:

- For a picture that people need to look at closely, use a normal `<img>`.
- For a status without a person, use Badge.
- To make it open something, put it inside a Button or a link, so it can be reached with the keyboard.

### Badge (`badge`)

A short, flat label for a status, a count or a category.

Use it when:

- Something in a list or a card has a status, such as Paid, Draft or Late.
- A number belongs to something, such as unread messages next to a folder.
- Use destructive only when something is wrong and someone should look at it.
- Use secondary or outline when many are on the screen, so the blue ones keep their meaning.

Use something else:

- To start an action or switch a filter on, use Button. A badge is flat with small corners, so nobody expects it to do something.
- For a sentence, write normal text. A badge holds one to three words.
- To pick one of a few options, use Segmented Control.

## AI

### Bubble (`bubble`)

A chat message. Blue for the sender, glass for the reply.

Use it when:

- You show a conversation: between people, with support or with an assistant.
- Use the default with `align="end"` for the person using the app, and secondary for every reply.
- Use ghost for long answers from an assistant, with headings, lists or code.
- Use destructive for a message that failed, and say so in words next to it.

Use something else:

- For the box people type in, use Prompt Input.
- For news that comes and goes, such as "Saved", use Toast.
- For a note about a control, use Tooltip.
- For content that nobody said, use Card.

### Prompt Input (`prompt-input`)

The box where someone writes to an assistant, with a send button that also stops the answer.

Use it when:

- Someone writes to an AI assistant or in a chat, where Enter sends and the text can be long.
- Pass `status` and `onStop` while an answer is being written, so it can be stopped.
- Put a few quiet buttons in the footer, such as attaching a file or picking a model. Use the ghost variant for them, so the blue one stays the main action.

Use something else:

- For a search or a single line in a form, use Input.
- For long text in a form, where Enter should make a new line, use Textarea.
- For the messages themselves, use Bubble.
