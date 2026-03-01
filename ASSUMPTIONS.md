# Assumptions

## Classification threshold

The 400 kg boundary (≥ 400 kg = Horse, < 400 kg = Pony) is taken directly from the spec and hardcoded in `src/features/horses/utils.ts`. Classification is weight-only; height, breed, and age are not considered. Animals with no recorded weight show "-" rather than being classified.

## Client-side pagination

`GET /horse` returns all horses in one response. Pagination is therefore done in the browser (10 per page). This is fine for the current dataset but would not scale — a real implementation would push limit/offset to the API.

## Form validation

Name is the only required field, as stated in Task 5. Height and weight accept integers only; decimals are silently truncated via `parseInt`.

## Navigation patterns

- **Horse detail / edit** — full-page routes (`/horses/:id`, `/horses/:id/edit`) rather than a modal or drawer. This supports direct linking and clean browser history.
- **Compare** — search-param based (`/compare?a=&b=`), so a comparison URL can be bookmarked or shared.
- **After adding a horse** — navigates back to the list rather than the new horse's detail page, to keep the flow simple.

## Out of scope

- **No Delete** — The API exposes no DELETE endpoint, so no delete functionality was built.
- **No Authentication** — The API also has no authentication, so neither does the app.

# AI corrections

These are cases where the AI-generated solution was overridden or corrected:

- **Dumb components** — AI initially used `useSearch` inside `HorseList` to read the `page` search param directly. Changed to receive `page` as a prop passed down from the route file, keeping router concerns out of leaf components.
- **Routing structure** — AI generated `$id.tsx` and `$id.edit.tsx` as sibling flat files, which caused TanStack Router to treat `$id` as a layout parent of `edit`. Fixed by restructuring to a `$id/index.tsx` + `$id/edit.tsx` folder.
- **Zod schema** — AI added `z.preprocess` to handle NaN for number inputs and `.positive()` validators on height and weight. Both were removed: NaN is handled by `setValueAs` in React Hook Form, and only name should be required.
- **Button placement** — AI initially put the "Add Horse" and "Compare" buttons in the route file. Moved into `HorseList` so the list owns its own toolbar.
- **Test assertions** — AI used `getByText('Horses')` for type classification, which is ambiguous when the same word appears in both a heading and a table cell. Replaced with `getAllByRole('cell')` and a `.toContain()` check on text content — the same pattern used for the home route.
- **Test file placement** — AI placed home-route compare-selection tests inside `compare.test.tsx`. Moved to `index.test.tsx` since they exercise the home route (`/`).
- **jsdom role limitation** — AI used `findByRole('columnheader')` for table header assertions; jsdom does not reliably expose that role on plain `<th>` elements. Replaced with `findByText('name', { selector: 'th' })`.
- **Test cleanup** — AI set up Vitest without globals enabled, which meant RTL's automatic `cleanup` was never registered. This caused DOM state to leak between tests (e.g. multiple of the same elements found). Fixed by explicitly calling `afterEach(cleanup)` in the test setup file.
- **UI component consistency** — AI rendered `HorseList` and `HorseCompare` using plain HTML `<table>`, `<th>`, and `<td>` elements rather than the shadcn Table components already used elsewhere in the project. Had to explicitly direct AI to use the shared `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, and `TableCell` components.
