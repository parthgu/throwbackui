---
version: alpha
name: Throwback UI
description: A retro-style look with glossy controls on flat surfaces, in gray with one blue and one red.
colors:
  light:
    primary: "{colors.light.gel-mid}"
    on-primary: "{colors.light.gel-ink}"
{{light}}
  dark:
    primary: "{colors.dark.gel-mid}"
    on-primary: "{colors.dark.gel-ink}"
{{dark}}
typography:
  headline-lg:
    fontFamily: Inter, ui-sans-serif, system-ui, sans-serif
    fontSize: 36px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.04em
  headline-md:
    fontFamily: Inter, ui-sans-serif, system-ui, sans-serif
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.03em
  title-lg:
    fontFamily: Inter, ui-sans-serif, system-ui, sans-serif
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: {{tracking}}
  title-md:
    fontFamily: Inter, ui-sans-serif, system-ui, sans-serif
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: {{tracking}}
  body-md:
    fontFamily: Inter, ui-sans-serif, system-ui, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: {{tracking}}
  body-sm:
    fontFamily: Inter, ui-sans-serif, system-ui, sans-serif
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: {{tracking}}
  label-lg:
    fontFamily: Inter, ui-sans-serif, system-ui, sans-serif
    fontSize: 17px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: {{tracking}}
  label-md:
    fontFamily: Inter, ui-sans-serif, system-ui, sans-serif
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: {{tracking}}
  label-sm:
    fontFamily: Inter, ui-sans-serif, system-ui, sans-serif
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: {{tracking}}
rounded:
{{rounded}}
spacing:
  tile-gap: 6px
  label-gap: 6px
  button-gap: 8px
  icon-gap: 8px
  page-margin: 16px
  field-gap: 20px
  card-padding: 24px
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
  popup:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  thumb-slide:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0, 0, 0.2, 1)
components:
  button-primary:
    backgroundColor: "{colors.light.gel-mid}"
    textColor: "{colors.light.gel-ink}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.control}"
    height: 40px
    padding: 18px
  button-secondary:
    backgroundColor: "{colors.light.silver-mid}"
    textColor: "{colors.light.silver-ink}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.control}"
    height: 40px
    padding: 18px
  button-destructive:
    backgroundColor: "{colors.light.red-mid}"
    textColor: "{colors.light.red-ink}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.control}"
    height: 40px
    padding: 18px
  input:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.field}"
    height: 40px
    padding: 14px
  input-disabled:
    backgroundColor: "{colors.light.disabled}"
    textColor: "{colors.light.ink-muted}"
  card:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.tile}"
    padding: "{spacing.card-padding}"
  tile:
    backgroundColor: "{colors.light.glass-mid}"
    textColor: "{colors.light.ink}"
    typography: "{typography.label-md}"
    rounded: "{rounded.tile}"
    padding: 16px
  dialog:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.tile-lg}"
    padding: 24px
  menu:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.ink}"
    rounded: "{rounded.tile}"
    padding: 5px
  menu-item-hover:
    backgroundColor: "{colors.light.track}"
    textColor: "{colors.light.ink}"
    typography: "{typography.body-md}"
    rounded: 18px
    height: 40px
    padding: 12px
  selected-item:
    backgroundColor: "{colors.light.soft}"
    textColor: "{colors.light.link}"
  error-badge:
    backgroundColor: "{colors.light.danger-soft}"
    textColor: "{colors.light.danger}"
    typography: "{typography.label-sm}"
    rounded: 6px
---

# Throwback UI

This file describes the look of [Throwback UI](https://throwbackui.com), a React component library. Use the library's components where they exist, and this file for everything else on the screen. The list of components is at https://throwbackui.com/llms.txt.

## Overview

Controls are glossy and large surfaces are flat. A button, a switch or a selected day has a gradient, a thin border and a highlight along the top. Badges, alerts and highlighted rows have a much weaker version of it, called satin. Pages, cards, tables and text have none of these.

The layout and type are modern: plain sans-serif text, large corners and generous spacing. Screens are mostly gray, with one blue button for the main action. Every surface is opaque.

There is a light and a dark theme.

## Colors

The colors are grays, one blue and one red. The names are the same in both themes. In a project with Throwback UI, each one is a CSS variable: `canvas` is `--tb-canvas`. Many are also Tailwind colors, such as `bg-tb-canvas`.

| Color | Use it for |
| --- | --- |
| `canvas` | The page background |
| `surface` | Cards, tables, menus, dialogs and fields |
| `sunken` | Avatars, badges and other gray areas |
| `disabled` | Disabled fields |
| `track` | The hover background of rows and menu items, and the groove of a segmented control or a progress bar |
| `overlay` | Covers the page behind a dialog or a drawer |
| `line` | Dividers, the borders of cards and tables, and placeholders for content that is loading |
| `edge` | The borders of tiles, menus, popovers, dialogs and drawers |
| `dot` | An optional grid of dots behind tiles and controls |
| `edge-strong` | The borders of fields and checkboxes, with a contrast of at least 3:1 |
| `ink`, `ink-muted` | Text, and secondary text |
| `ring` | The focus ring |
| `link` | Links |
| `soft`, `soft-hover` | The pale blue background of selected items, such as a table row or the open page in a sidebar |
| `danger`, `danger-soft`, `danger-soft-hover` | Error text and borders, and the background behind the text |
| `gel-*` | The glossy blue of the main action, active controls and the user's own chat messages |
| `silver-*` | The glossy gray of the other buttons |
| `red-*` | The glossy red of destructive buttons and failed messages |
| `glass-*` | The pale gradient of tiles, chat replies, toolbars, menubars and title bars |
| `thumb-*` | The raised thumb in a segmented control |
| `knob-*` | The thumb of a switch |
| `window-*` | The three dots in the title bar of a window, and nothing else |

`primary` is the blue of the main button, as one flat color.

There is no green for success and no yellow for warnings. The dots of a window don't show a state. Use an icon and a short label instead. Color is never the only sign of a state.

To tell a few categories apart, such as the parts of a usage bar, use `link`, `gel-low`, `ink` and `edge-strong`, in that order. Leave a small gap between the parts and label each one.

Text has a contrast of at least 4.5:1 in both themes.

## Typography

Use the font of the project. For a new design, use Inter. There are two weights, 400 and 500, and the letter spacing is slightly tight everywhere.

- **Headlines** are for the title of a page. `headline-lg` grows to 48 px on wide screens.
- **Titles** are for dialogs (`title-lg`) and cards (`title-md`).
- **Body** is 16 px. Use `body-sm` with `ink-muted` for descriptions and hints.
- **Labels** are for buttons (`label-lg`), form fields and tiles (`label-md`) and badges (`label-sm`).

Use sentence case, and no text in all caps.

## Layout

Keep related things close together, and leave more space between groups.

- **Forms:** the label is 6 px above its field, and fields are 20 px apart.
- **Cards:** 24 px of padding.
- **Tiles:** a grid with gaps of 6 px. Tiles can have different sizes.
- **Buttons:** 8 px between them. In a dialog, the main action is last.
- **Phones:** a page margin of 16 px. Everything fits at 320 px without scrolling sideways.

Controls are 40 px high. In tables and toolbars they can be 32 px.

## Elevation & Depth

There are two shadows.

| Shadow | Use it for | Light | Dark |
| --- | --- | --- | --- |
| `--tb-shadow-low` | Buttons and chat bubbles | `{{shadow-low}}` | `{{shadow-low dark}}` |
| `--tb-shadow-high` | Tiles, menus, popovers, dialogs and drawers | `{{shadow-high}}` | `{{shadow-high dark}}` |

Cards and tables have no shadow. A border in `line` separates them from the page.

Buttons, tiles, thumbs and small things that show a state use one of these materials. Each one is a vertical gradient with a 1 px border.

| Material | Gradient, from top to bottom | Border | Class |
| --- | --- | --- | --- |
| Blue gel | `gel-top`, `gel-mid` in the middle, `gel-low` near the bottom, `gel-end` | `gel-edge` | `tb-gel` |
| Silver gel | The same with `silver-*` | `silver-edge` | `tb-gel tb-gel-silver` |
| Red gel | The same with `red-*` | `red-edge` | `tb-gel tb-gel-red` |
| Glass | `glass-top`, `glass-mid`, `glass-end` | `edge` | `tb-glass` |
| Raised thumb | `thumb-top`, `thumb-end` | `thumb-edge` | `tb-raised` |
| Satin | The background color of the element, slightly lighter in the top 18 px and slightly darker in the bottom 14 px | The text color at 25% | `tb-satin` |

Gel also has a white highlight just inside the top edge, about as tall as the text is high. In the dark theme it fades out above the letters.

Satin has no shadow, so it doesn't look like a button. Use it for badges, alerts, highlighted rows and the open page in a sidebar.

In a project with Throwback UI, use the gel and glass classes together with `relative isolate`. The exact CSS is in [materials.css](https://github.com/parthgu/throwbackui/blob/main/packages/react/src/styles/materials.css).

## Shapes

Corners are large and depend on the element, not on its size.

| Corner | Use it for |
| --- | --- |
| `control` | Buttons, switches and segmented controls |
| `field` | Inputs, selects, text areas and tooltips |
| `tile` | Cards, tiles, menus and popovers |
| `tile-lg` | Dialogs, drawers and tall tiles |
| `bubble`, `bubble-tight` | Chat bubbles. The tight corner is at the bottom, on the side of the speaker |

When one rounded element sits inside another, subtract the gap from the outer corner. A menu with 24 px corners and 6 px between its edge and its items has items with 18 px corners.

## Motion

Transitions are short, and things only move a little. Color changes take 120 ms. Popups fade in and grow from 98% in 150 ms. The thumb of a switch or a segmented control slides in up to 200 ms.

Only things that show waiting or sound move on their own: a spinner, a placeholder that pulses, a progress bar without a value and the bars of a voice. The pointer of an agent takes 500 ms to a new place. Nothing moves for decoration. Turn off all transitions when the user prefers reduced motion.

## Components

The `components` in the tokens use the light colors. For the dark theme, use the colors with the same names under `dark`.

- **Buttons:** one blue button per view, for the main action. The others are silver, or flat with a border in `silver-edge`. In tables and toolbars, use flat buttons.
- **Selection:** a checked checkbox, a switch that is on and a selected day are blue gel. The selected part of a segmented control is a raised thumb in a gray groove. Larger selected areas, such as a range of days or a table row, are flat in `soft`.
- **Fields:** flat, with a border in `edge-strong`. An error adds a border in `danger` and a message below the field.
- **Cards and tables:** flat, in `surface` with a border in `line`.
- **Tables:** the header is `body-sm` in `ink-muted`. Rows are 48 px high with a line between them. Numbers are aligned to the end. Inside a card, a table has no border of its own.
- **Progress:** a blue gel bar in a gray groove, 14 px high. In a table it is a flat line in `link` on `line`, 6 px high.
- **Badges:** satin, in `soft`, `sunken` or `danger-soft`, with small corners. An outline badge is flat.
- **Messages on the page:** satin, in `surface`. An error is in `danger-soft` with a title in `danger` and an icon.
- **Sidebars:** flat, in `surface` with a border in `line`. Rows are 40 px high. The open page is satin, in `soft` with text in `link`.
- **Scroll bars:** a thin silver thumb without a groove.
- **Keys:** a small box in `surface` with a border that is thicker at the bottom.
- **Toolbars and menubars:** one row of small flat buttons on glass, or on `surface` in a dense screen. A button that stays on is flat in `soft`.
- **Windows:** a frame for a screenshot, an editor or a demo. The title bar is glass and the content is flat, in `surface`.
- **Tool calls and reasoning:** a thin glass bar with a round light of 20 px and an icon in it. The light is blue gel while something runs or waits for the user, silver when it is done and red when it failed. The state is always written out too.
- **Questions from an agent:** flat, in `surface`, with the buttons on a strip of glass at the bottom.
- **Voice:** a row of blue gel bars while someone speaks. The bars are dots in `edge-strong` otherwise.
- **Pointer of an agent:** blue gel, with its name in a small label.
- **Menus, dialogs and drawers:** flat, in `surface` with a border in `edge` and the high shadow. The highlighted row of a menu is satin, in `track`.
- **Focus:** a 2 px outline in `ring`, 3 px outside the element.
- **Touch targets:** at least 24 by 24 px, and 40 px for the main controls.

## Do's and Don'ts

- Do use one blue button per view.
- Do keep pages, cards, tables and text flat.
- Do use the color names, so that both themes work.
- Don't add gloss to a large surface.
- Don't make a surface transparent or blur what is behind it.
- Don't add other colors, shadows or font weights.
- Don't show a state with color alone.
