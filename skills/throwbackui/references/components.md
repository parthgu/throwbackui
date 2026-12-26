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

### Combobox (`combobox`)

An input that filters a list of options, to pick one or several.

Use it when:

- To pick from a long list of known options, such as a country, a city or a person.
- For an input with autocomplete, when only the listed options are allowed.
- To pick several options, which are then shown as chips.
- Next to inputs in a form. It has the same height, corners and border.

When to use something else:

- For fewer than about fifteen options, use Select.
- For two to four short options, use Segmented Control or Radio Group, so all of them are visible.
- For text that doesn't have to be in the list, use Input.
- To run an action instead of picking a value, use Command.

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

- To pick one of about five to fifteen known options, such as a role, a status or a language.
- Next to inputs in a form. It has the same height, corners and border.
- Use the small size in toolbars and above tables.

When to use something else:

- For two to four short options, use Segmented Control, so all of them are visible.
- For a long list that people search by typing, use Combobox.
- When each option needs a sentence of explanation, use Radio Group.
- To run an action from a list, such as rename or delete, use Dropdown Menu.
- To pick a date, use Date Picker.

## Overlays

### Alert Dialog (`alert-dialog`)

A modal window that asks for a decision before anything else can be done.

Use it when:

- To confirm a destructive action, or one that can't be undone.
- Before the user loses their input, such as when they leave a form with unsaved changes.
- Ask one question in the title, and name the item. Label the main button with the same verb, such as Delete project.

When to use something else:

- For a form or any other content, use Dialog. It also closes with a click outside.
- To say that something worked, use Toast.
- For an action that can be undone, do it right away and show a Toast with an Undo button.
- For an error in a field, use Field, which shows it under the field.

### Dialog (`dialog`)

A modal window for a short task.

Use it when:

- For a short task that has to be finished before going on, such as renaming a file.
- Put the main action last in the footer, and label it with a verb, such as Delete project.

When to use something else:

- To confirm a destructive action, use Alert Dialog. A click outside doesn't close it.
- For a few details next to a button, use Popover.
- For a panel that slides in from an edge and can be swiped away, use Drawer.
- For a list of actions, use Dropdown Menu.
- To confirm that something worked, use Toast, which doesn't interrupt the user.
- For the main menu on a phone, use Mobile Menu.
- For a long form or several steps, use a page with its own URL.

### Drawer (`drawer`)

A panel that slides in from an edge of the screen and can be swiped away.

Use it when:

- On phones, for details or a short task that opens from the bottom, near the thumb.
- On wide screens, for a form or details beside the page, from the right.
- For a list that starts low and can be dragged up to fill the screen, with `snapPoints`.

When to use something else:

- To confirm that something should be deleted, use Alert Dialog.
- For a short form on a wide screen, use Dialog.
- For the main menu on a phone, use Mobile Menu, or Sidebar for an app that shows it beside the page on a wide screen.
- For a list of actions, use Dropdown Menu.
- For a long form with several steps, use a page with its own URL.

### Hover Card (`hover-card`)

A preview of a link that appears on hover or keyboard focus.

Use it when:

- To preview the page behind a link, such as a profile, an article or an issue.
- Only for content that is also on that page, because many people never see the card.

When to use something else:

- For the name of an icon button, use Tooltip.
- For content that everyone needs, or with buttons and fields in it, use Popover. It opens with a click.
- Don't use it on buttons. The trigger has to be a link.

### Popover (`popover`)

A small panel that opens next to a button.

Use it when:

- For something small that belongs to a button, such as a short form, a few filters or more details.
- When people still need to see the page behind it.
- When the content is interactive, which a tooltip can't be.

When to use something else:

- For a list of actions, use Dropdown Menu. It has the right keyboard behavior and roles.
- To choose one value from a list, use Select.
- To preview the page behind a link, use Hover Card.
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
- For a message that has to stay on the page, use Alert.
- For something that needs a decision, use Dialog.
- When the result is already visible on the page, show nothing.
- Don't put the only way to do something in a toast, because it disappears.

### Tooltip (`tooltip`)

A small label that appears on hover or keyboard focus.

Use it when:

- To show the name of an icon button.
- To show a keyboard shortcut, with Kbd.
- Keep it to a few words.

When to use something else:

- Don't put essential information in a tooltip. Touch screens don't show it.
- For more than one line, or for anything with a link or a button in it, use Popover.
- To preview the page behind a link, use Hover Card.
- To explain a field, write the text under the field.
- A button with a text label rarely needs one.

## Menus

### Command (`command`)

A search field with a list of commands that gets shorter as you type.

Use it when:

- For a command palette that opens with a shortcut, such as ⌘K, in an app with many pages and actions.
- For a list of actions that is too long to read through.
- Put it in a CommandDialog to open it over the page.

When to use something else:

- To pick a value in a form, use Combobox. It submits the value and works with Field.
- For up to about ten actions, use Dropdown Menu.
- Don't make it the only way to reach a page or an action. Many people never open it.

### Context Menu (`context-menu`)

A menu of actions that opens with a right click or a long press.

Use it when:

- As a shortcut to the actions on an item, such as a file, a row or a photo.
- On a canvas or an editor, where the pointer is already in the right place.
- Together with a visible button that has the same actions, because nothing on the page shows that the menu is there.

When to use something else:

- For actions that people need to find, use Dropdown Menu on a button.
- For the commands of a whole app, use Menubar or Command.
- Don't replace the browser's own menu on text or links, where people expect to copy or open them.

### Dropdown Menu (`dropdown-menu`)

A menu of actions or settings that opens from a button.

Use it when:

- For secondary actions, behind an icon button or a labeled button.
- For account links, such as profile, billing and sign out.
- For view settings that can be turned on and off.

When to use something else:

- To pick a value in a form, use Select.
- For two to five choices that fit on the page, use Segmented Control or Radio Group.
- For actions that open with a right click, use Context Menu.
- For a row of menus, use Menubar. For a long list that needs a search field, use Command.
- For text, fields or anything else that is not a list of actions, use Popover.
- Don't hide the main action of a page in a menu. Use Button.

### Menubar (`menubar`)

A row of menus with the commands of an app.

Use it when:

- For an app with many commands, such as an editor, at the top of its window.
- To group commands under short names, such as File, Edit and View.
- Use the flat variant inside a card or a window.

When to use something else:

- For the pages of a website, use links or Mobile Menu.
- For one menu, use Dropdown Menu.
- For buttons that act with one click, use Toolbar.
- To find a command by typing, add Command.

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

### Breadcrumb (`breadcrumb`)

Shows where the current page is in the site, with a link to each level above it.

Use it when:

- On pages at least two levels deep, such as a file in a folder or a product in a category.
- At the top of the page, above the title.

When to use something else:

- To switch between views of the same page, use Tabs.
- For the main navigation of an app, use Sidebar.
- For the steps of a form, use a heading such as "Step 2 of 4", or Progress.
- On a site with one level of pages, leave it out.

### Mobile Menu (`mobile-menu`)

A full-screen navigation menu for phones, built from tiles.

Use it when:

- For site or app navigation that doesn't fit in the header on a phone.
- Use a tall tile for the most important page, pill or default tiles for the rest, and a primary tile at the end for the main action.
- Show it on small screens only. Add `md:hidden` to the trigger and show normal links on larger screens.

When to use something else:

- For the navigation of an app that also has a sidebar on a wide screen, use Sidebar. On phones it opens as a drawer.
- For the links in a header on a wide screen, use plain links.
- For a short list of actions on one thing, use Dropdown Menu.
- To ask a question or show a form on top of the page, use Dialog or Drawer.
- To switch between two to five views of the same page, use Tabs.

### Pagination (`pagination`)

Links to the pages of a long list.

Use it when:

- Below a table, a list or search results that are split into pages.
- When people need to come back to the same page, because each page has its own URL.

When to use something else:

- To switch between views, use Tabs.
- For the steps of a form, use buttons named Back and Continue.
- For a feed that nobody reads to the end, use a button named "Show more".
- For a list that fits on one page, leave it out.

### Sidebar (`sidebar`)

The navigation at the side of an app. It can be closed, and on phones it opens as a drawer.

Use it when:

- For the main navigation of an app with more than about five places, such as an admin panel, a mail app or a docs site.
- For a list that stays open next to its content, such as folders, projects or chats.
- Use `collapsible="icon"` when every row has a clear icon and people switch often.

When to use something else:

- For the menu of a marketing site on a phone, use Mobile Menu.
- For two to five views of one page, use Tabs.
- For details or a form beside the page, use Drawer.
- For the commands of an app, use Menubar or Dropdown Menu.

### Tabs (`tabs`)

Switches between sections of content in the same place.

Use it when:

- To split related content into sections when people only need one at a time, such as details, shipping and returns.
- Use the default variant for a small part of a page, such as a card or a panel.
- Use the `line` variant for the main sections of a page.

When to use something else:

- To choose a value or change how one list is shown, use Segmented Control. Tabs always have panels.
- When people need to compare or read all of the content, show it under headings or use Accordion.
- When each part has its own URL, use links in a `<nav>`, or Sidebar for a whole app.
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
- Don't put a Card inside a Card. Use a Separator or spacing instead.

### Scroll Area (`scroll-area`)

A scrolling container with the same scroll bars in every browser.

Use it when:

- For a list or a log with a fixed height inside a panel, such as a Card, a Window or a Popover.
- For a row of items that is wider than its container, with a horizontal ScrollBar.
- When the scroll bar should stay visible, so people see that there is more.

When to use something else:

- For the whole page, use the scrolling of the browser.
- Dialog, Drawer, Select, Command and Table already scroll by themselves.
- For very long lists, use a library that only renders the visible rows.

### Separator (`separator`)

A thin line between two pieces of content.

Use it when:

- To divide sections inside a Card, a Popover or a page where spacing alone isn't clear enough.
- Between short items in a row, such as links or facts, with `orientation="vertical"`.

When to use something else:

- Between the rows of a list, use the `divide-y divide-tb-line` classes on the list.
- In a menu, a toolbar or a field group, use the separator of that component, such as DropdownMenuSeparator.
- If more space between the sections is enough, leave the line out.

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

### Alert (`alert`)

A message on the page that needs attention.

Use it when:

- For a problem or a notice that affects the whole page or section, such as a failed payment or planned maintenance.
- Above a form, when it couldn't be submitted.
- Use destructive for errors, and the default for everything else.

When to use something else:

- To confirm that something worked, use Toast.
- For a question the user has to answer first, use Alert Dialog.
- For an error in one field, use FieldError in Field.
- For a status in a list, use Badge.

### Progress (`progress`)

A bar that shows how much of a task is done.

Use it when:

- For a task that takes more than a few seconds and has a known length, such as an upload or an import.
- For steps that are done, such as lessons or tasks in a project.
- With `value={null}`, for a long task whose length isn't known yet.
- Use the flat variant in tables and other dense screens.

When to use something else:

- For a short wait of unknown length, use Spinner.
- For content that is loading, use Skeleton.
- To let the user change a value, use Slider.

### Skeleton (`skeleton`)

A gray placeholder in the shape of content that is still loading.

Use it when:

- While a page or a list loads and you know what its layout will be.
- To stop the page from moving when the content arrives. Give each block the size of what replaces it.

When to use something else:

- If you don't know the layout, or for a short wait inside a control, use Spinner.
- If you know how far along it is, use Progress.
- For something that loads in less than about half a second, show nothing.
- For an empty list, write a message.

### Spinner (`spinner`)

Shows that something is loading.

Use it when:

- When something takes longer than about a second and you can't tell how long.
- Put it where the result will appear, or next to a short message.
- Inside a Badge or a line of text, to show that one item is still in progress.

When to use something else:

- For a loading button, use the `loading` prop of Button. It shows the same spinner.
- If you know how much is done, use Progress.
- For a page or a list whose layout you know, use Skeleton.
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
- To show a key or a shortcut, use Kbd.

### Kbd (`kbd`)

Shows a key or a keyboard shortcut.

Use it when:

- To show a shortcut in help text, a Tooltip, a Button or a search field.
- For a list of all the shortcuts in an app.

When to use something else:

- In a menu, use its shortcut part, such as DropdownMenuShortcut or CommandShortcut.
- For a status or a count, use Badge.
- It only shows the shortcut. Handle the key press in your own code.

### Table (`table`)

Rows and columns of data, with a header, a footer and a caption.

Use it when:

- To compare the same details of several things, such as invoices, files or members.
- For numbers that people scan or add up.
- Use the plain variant inside a Card or a Window.

When to use something else:

- For a list with one or two details per item, use a list.
- For a few facts about one thing, use a description list in a Card.
- To pick one option from a list, use Radio Group or Select.
- To arrange a page, use grid or flex classes.

## AI

### Agent Cursor (`agent-cursor`)

A pointer with a name that shows where an AI agent is working on the page.

Use it when:

- To show which field, row or button an agent is using while it works in your app.
- In a shared document or on a canvas, for one or more agents.
- In a demo or a product tour, to show a click with `pressed`.

When to use something else:

- For an explanation next to a control, use Tooltip or Popover.
- For what an agent did, use Tool. The pointer leaves no record.
- Don't use it as the only sign that something changed. Say it in text too.

### Bubble (`bubble`)

A chat message bubble, with variants for sent and received messages.

Use it when:

- For conversations between people, with support or with an AI assistant.
- Use the default variant with `align="end"` for the current user, and secondary for replies.
- Use ghost for long assistant answers with headings, lists or code.
- Use destructive for a message that failed to send, and explain what happened next to it.

When to use something else:

- For the text box, use Prompt Input.
- For the scrolling list around the messages, use Message Scroller.
- For a short notification, such as "Saved", use Toast.
- For a note about a control, use Tooltip.
- For content that isn't a message, use Card.

### Confirmation (`confirmation`)

Asks the user in a chat before an AI agent does something, and shows the answer afterwards.

Use it when:

- Before a tool call that sends a message, buys something or removes data.
- When the agent needs access to private data, such as a calendar.
- Name the action on the button, such as "Send invoice", and say in the description what happens next.

When to use something else:

- Before something the user started, such as pressing Delete, use Alert Dialog.
- For a message that needs no answer, use Alert.
- For harmless calls, such as a search, show a Tool without asking.

### Message Scroller (`message-scroller`)

A scrolling list for a conversation. It follows a response while it streams and keeps the user's place.

Use it when:

- For the messages of an AI assistant. Set `scrollAnchor` on the user's messages and `autoScroll` on the provider.
- For a conversation between people, where older messages load at the top.
- To open a saved conversation at the last question. Use `defaultScrollPosition="last-anchor"`.
- To jump to a message from a search result or a list of topics, with `useMessageScroller`.

When to use something else:

- For content that doesn't grow, such as a list in a panel, use Scroll Area.
- For the messages themselves, use Bubble inside a MessageScrollerItem.
- For thousands of messages, add a library that only renders the visible rows.

### Prompt Input (`prompt-input`)

A text box for chat and AI apps, with a button to send a message or stop the response.

Use it when:

- For AI assistants and chats, where Enter sends and messages can be long.
- Pass `status` and `onStop` so the user can stop a response while it streams.
- Put secondary buttons in the footer, such as attaching a file or picking a model. Use the ghost variant for them.

When to use something else:

- For a search or a single line in a form, use Input.
- For long text in a form, where Enter should make a new line, use Textarea.
- For the messages themselves, use Bubble inside a Message Scroller.

### Reasoning (`reasoning`)

The thoughts of an AI model, open while it thinks and closed when it is done.

Use it when:

- Above a response, for the reasoning that some models send before their answer.
- Set `isStreaming` while the model thinks. It opens, shows the time it took at the end, and closes.
- For the steps of an agent, with a Tool for each call inside it.

When to use something else:

- For a single tool call, use Tool.
- For the response itself, use Bubble.
- If you have no text to show, use a Spinner with "Thinking…" next to it.
- For other content that opens and closes, use Accordion.

### Tool (`tool`)

One tool call of an AI agent, with its state, and its input and output when opened.

Use it when:

- To show what an AI agent does between its messages, such as searching, reading a file or calling an API.
- Pass the `state` of the call as it changes. The user sees whether it is running, done or failed.
- Use the flat variant when an agent makes many calls in a row.

When to use something else:

- For the thoughts of the model, use Reasoning.
- To ask before a tool runs, use Confirmation.
- For other content that opens and closes, such as questions and answers, use Accordion.
- For the progress of an upload or an import, use Progress.

### Voice Wave (`voice-wave`)

Bars that move with a voice, for speech input, voice assistants and calls.

Use it when:

- To show that the app is listening, with the `stream` of the microphone.
- To show that a voice assistant is speaking. Pass its audio as a `stream`, or leave it out for a wave that moves by itself.
- To show who is speaking in a call, with the flat variant next to each name.

When to use something else:

- For loading or thinking, use Spinner or Reasoning.
- For the progress of a recording or a file, use Progress or Slider.
- Don't use it as the only sign that the microphone is on. Say it in text too.
