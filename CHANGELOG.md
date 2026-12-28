# Changelog

## 0.2.0

- Petal corners on every component: two opposite corners are round and two are tight. `--radius-base` is now 14px, and the new `--radius-tight` sets the tight corners.
- `AspectRatio` has petal corners by default. Use `rounded-none` for square ones.
- One-sided classes such as `rounded-t-card` no longer work with the kit's corner sizes.
- Wine red lead colour. Links, highlights and focus outlines follow `--primary`.
- Switches, checkboxes, radio buttons and sliders have springy motion.
- The highlight glides between tabs, toggles and list items.
- Menus, selects, comboboxes, command menus and dialogs bring their content in one piece at a time.
- Rating stars pop, and `PinInput` has an `invalid` prop that shakes the cells.
- Destructive buttons are outlined, and date and time field errors have an icon.
- New tokens: `--primary-text` and `--highlight`. New class: `field-error`.

## 0.1.0

First release.

- 43 components covering forms, dates, overlays, navigation and display.
- Light and dark themes based on CSS variables.
- Documentation site with live demos.
