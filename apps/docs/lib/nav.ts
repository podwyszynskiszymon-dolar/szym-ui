export interface Page {
  slug: string;
  title: string;
  description: string;
  href: string;
}

const page = (base: string) => (slug: string, title: string, description: string): Page => ({
  slug,
  title,
  description,
  href: `${base}/${slug}`,
});
const guide = page("/docs");
const c = page("/docs/components");

export const guides: Page[] = [
  guide("introduction", "Introduction", "Styled, accessible React components for personal websites."),
  guide("getting-started", "Getting Started", "Install the kit and render your first component."),
  guide("theming", "Styling and Theming", "Change colours, radius and individual components."),
  guide("dark-mode", "Dark Mode", "Switch between the light and dark themes."),
  guide("composition", "Composition", "How parts, refs and custom elements work."),
  guide("dates", "Dates", "Date values, languages and prerendered pages."),
];

export const components: Page[] = [
  c("accordion", "Accordion", "Stacks sections that expand to show their content."),
  c("alert-dialog", "Alert Dialog", "Interrupts to confirm an important action."),
  c("aspect-ratio", "Aspect Ratio", "Keeps content at a fixed width-to-height ratio."),
  c("avatar", "Avatar", "Shows a picture of a person, with initials as a fallback."),
  c("button", "Button", "Triggers an action or links to a page."),
  c("calendar", "Calendar", "Displays months and lets people pick a day."),
  c("checkbox", "Checkbox", "Turns an option on or off, with a mixed state."),
  c("collapsible", "Collapsible", "Shows or hides one block of content."),
  c("combobox", "Combobox", "Filters a list as you type, for one or many choices."),
  c("command", "Command", "Searches and runs actions from the keyboard."),
  c("context-menu", "Context Menu", "Opens a menu of actions on right click."),
  c("date-field", "Date Field", "Types a date one segment at a time."),
  c("date-picker", "Date Picker", "Combines a date field with a calendar popup."),
  c("date-range-field", "Date Range Field", "Types a start and end date in one field."),
  c("date-range-picker", "Date Range Picker", "Combines a range field with a calendar popup."),
  c("dialog", "Dialog", "Shows content in a window above the page."),
  c("dropdown-menu", "Dropdown Menu", "Opens a menu of actions from a button."),
  c("input", "Input", "Collects a single line of text."),
  c("label", "Label", "Names a form control."),
  c("link-preview", "Link Preview", "Previews a link's destination on hover."),
  c("menubar", "Menubar", "Groups several menus in a persistent bar."),
  c("meter", "Meter", "Shows a measurement within a known range."),
  c("navigation-menu", "Navigation Menu", "Navigates a website, with rich dropdown panels."),
  c("pagination", "Pagination", "Moves between pages of results."),
  c("pin-input", "Pin Input", "Enters a one-time code, one character per cell."),
  c("popover", "Popover", "Shows rich content anchored to a button."),
  c("progress", "Progress", "Shows how much of a task is done."),
  c("radio-group", "Radio Group", "Picks exactly one option from a visible list."),
  c("range-calendar", "Range Calendar", "Displays months and lets people pick a range of days."),
  c("rating-group", "Rating Group", "Collects a star rating."),
  c("scroll-area", "Scroll Area", "Scrolls content with slim, consistent scrollbars."),
  c("select", "Select", "Picks one option from a popup list."),
  c("separator", "Separator", "Divides content with a thin line."),
  c("slider", "Slider", "Picks a number or range by dragging."),
  c("switch", "Switch", "Turns a setting on or off immediately."),
  c("tabs", "Tabs", "Switches between related panels."),
  c("textarea", "Textarea", "Collects several lines of text."),
  c("time-field", "Time Field", "Types a time one segment at a time."),
  c("time-range-field", "Time Range Field", "Types a start and end time in one field."),
  c("toggle", "Toggle", "Stays pressed until it is clicked again."),
  c("toggle-group", "Toggle Group", "Groups toggles so one or several can be active."),
  c("toolbar", "Toolbar", "Groups controls with arrow-key navigation."),
  c("tooltip", "Tooltip", "Names or explains a control on hover and focus."),
];

export const allPages = [...guides, ...components];
