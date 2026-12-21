# Toolbar rules

How the `@nateadmin/ui` Toolbar is used on every page. These are the owner's decisions made while the bar was rolled out across the Simply Funding apps (11/24/2026 to 12/16/2026). Where a later decision replaced an earlier one, only the later one is written here.

Read this with the library README. The README says what each part does. This file says how a page must use them.

## 1. Who decides what

- The library sets the rules and pages conform. A behavior decided on one page is the rule for every page that uses that component.
- A page never orders the bar's parts, never sets a width on a part, and never gives an icon square a text label. The library places and sizes everything.
- A page never re-creates a library behavior. If a page needs something the bar does not do, add it to the library, release, then use it.
- An app's own picker goes on the bar inside `ToolbarField`, which gives it the bar's width rules. Never size a picker on a page.
- Never give a bar `Button` a custom `data-slot`.

## 2. Where the bar sits

- The toolbar is the top of the page. Only the figures strip (`StatStrip`) may sit above it. Nothing else, ever. Cards, descriptions and settings go under the bar.
- One space everywhere: 12px between the bar, the figures, the charts, the grid and the footer, and 12px above the bar.
- Everything a person chooses is on the bar. Nothing is picked from inside the page.

## 3. Order of the parts, left to right

1. Leading parts: the report dropdown, a view switch, saved views, and tabs shown as a dropdown.
2. Search. It is first when there are no leading parts.
3. Tabs shown as open tabs come second, right after the search.
4. Named parts: dropdown filters with a name on them, and a page's plain named buttons (Chat, Reload).
5. The icon squares, as one group with nothing between them, in this order: Expand All, Status, date range, Filters, Export, Columns.
6. The page's main action (the one filled button: Add user, New task). It is always the last part of the bar.

Export has two cases:

- Beside a filled main action, Export is a plain square before Columns.
- With no filled main action, Export is the call to action: it is filled and sits last, after Columns.

Columns is otherwise the last icon square on every bar.

## 4. Icon squares

- Expand All, Status, date range, Filters, Export and Columns are icon-only 36px squares on every bar. No text label, no arrow.
- A dot on the corner says a range or a status is set. The hover tip names what is set.
- The words (for example "Expand all") are the hover tip and the screen reader name.
- Anything that is a dropdown with a name on it keeps its arrow.
- Every icon on a bar is unique. On a phone the bar shows icons only, so two parts with the same icon cannot be told apart. This holds for filters, actions and menus alike.

## 5. Sizes and room

- The 36px square is the smallest thing on a bar. No button is narrower than it is tall, a page's own short text button included.
- Nothing on the bar moves after a choice. Picking a value never changes a field's width, and no part appears or disappears while data loads: it is disabled instead.
- A multi-select filter is as wide as "Label: All" and its count ("Agent: 2"), not its longest option. One picked option shows by name in that room, cut with "..." and shown whole on hover.
- A single-select dropdown fits its longest option.
- On a bar with a search, the search takes the free room and every dropdown keeps the width of its own text.
- On a bar with no search, the dropdowns share the free room.
- A bar that ran out of room still caps each dropdown at its own text.
- Every row of the bar is filled edge to edge, on one row or when it wraps. Buttons, the count and the actions slot stay at their own size.
- Tabs may be capped so the search stays wider (288px on a page with a search and tabs).

## 6. Filters

- Filters are multi-select. Anything a person could want more than one of, they can pick more than one of. Nothing picked means all.
- Single-select needs a reason: the choices exclude each other (views, status tabs, sort order).
- The Filters button opens as a dropdown under its button, never a modal.
- Every toolbar dropdown opens left-aligned under its button.

## 7. Dates

- One calendar field per bar (`ToolbarDateRange`), an icon square.
- When a list has several dates (Submitted, Promised, Confirmed, Settled), choosing which date the range applies to is a `Date` filter on the bar beside the calendar. It is never a menu inside the calendar popup. It is multi-select: a row passes when any picked date is in the range, and none picked means any of them.
- Named periods (pay periods) live inside the calendar picker as presets, not in a dropdown of their own on the bar. Show them as one column of date ranges (`mm/dd/yyyy - mm/dd/yyyy`), current on top. A wrapped grid of month names was rejected.
- Dates show as mm/dd/yyyy and can be typed.

## 8. Columns, export, groups

- Every list has the Columns button, and there is one column manager (`ColumnsMenu`). Never build a second column picker.
- The column choice is saved per person and per list, on the user's profile, never in the browser. The first column always shows.
- Rows per page is saved the same way.
- Export is one menu: CSV, Excel, PDF or Email. It is the only way anything is exported or printed.
- Expand All is the one place sub-rows fold. Groups start closed on every page load. Expand All and Collapse All last for the visit and are not saved.

## 9. Converting a page to the bar

- One page at a time. Never replace bars in bulk.
- Before converting, list everything the old bar did: search, filters, tabs, counts, exports, actions, state kept in the URL. Confirm each one still works on the new bar before calling it done.
- Check the page at 1100, 1280 and 1366 wide, at tablet and phone widths, in light and dark.

## 10. What the library README still says differently

The README's line "the field is always as wide as its widest text" is the older rule. Section 5 above is the current behavior of the library (0.36.0 and later).
