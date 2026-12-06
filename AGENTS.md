# TeaTime Admin frontend

## Project and structure

This is the React and TypeScript frontend for TeaTime restaurant operations. Use the existing Vite, Material UI, Zustand, React Router, TanStack Query, and Zod stack.

- `src/features/`: domain pages and feature components.
- `src/features/layout/`: authenticated app shell; `navigation.tsx` is the navigation metadata source.
- `src/features/auth/`: login UI and validation schema.
- `src/theme/tokens.ts`: shared app colors and layout dimensions.
- `src/theme/theme.ts`: Material UI theme and component defaults.
- `src/stores/`: authentication, ERP state, and tokens.
- `src/api/`: backend endpoints and HTTP helpers; `src/services/api.ts` contains mock-backed query hooks.
- `src/types/index.ts`: shared domain types.
- `src/components/`: reusable controls, dialogs, and status widgets.
- `public/`: static assets; login artwork is in `public/images/`.

## Commands

Use the Node and pnpm versions declared in `package.json` and preserve `pnpm-lock.yaml`.

- `pnpm dev`: development server, port 3000.
- `pnpm lint`: TypeScript checking (`tsc --noEmit`); this is not ESLint.
- `pnpm build`: production build.
- `pnpm preview`: serve the production build for browser checks.

If the Windows package-manager shim is blocked, use existing local tools directly, without changing global trust settings:

```powershell
node node_modules/typescript/bin/tsc --noEmit
node node_modules/vite/bin/vite.js build
node node_modules/vite/bin/vite.js --port 3000 --host 127.0.0.1
node node_modules/vite/bin/vite.js preview --host 127.0.0.1
```

## UI and behavior

- Follow the established login palette: warm ivory and blush surfaces, crimson primary actions, orange accents, dark text, and subtle warm borders. Reuse theme tokens rather than introducing another palette.
- Keep the app bar at `layoutSizes.header` and the collapsed navigation rail at `layoutSizes.rail`; use these values for sticky offsets and content spacing.
- The icon rail remains visible when collapsed. Desktop expansion overlays the content. Mobile expansion uses a dismissible modal drawer. Preserve keyboard navigation, tooltips, focus indicators, and current-route labels.
- Do not add a repeated route-title tab bar. Use `src/components/widgets/CommonTabs.tsx` for explicitly requested content tabs, such as User List / Role List. Reference screenshots guide only the UI elements the user asks to change.
- The app bar account control shows only an avatar; keep user details in its dropdown menu. Do not add reporting date filters to the app bar.
- Render the dashboard directly inside the main content area without an outer card or duplicate padding. Use `src/components/widgets/CommonFilter.tsx` for grouped, searchable filters; configure groups and keep selected values in the consuming page.
- Use `src/components/widgets/CommonDatePicker.tsx` for single-date selection. Keep the YYYY-MM-DD value in the consuming page and pass inclusive `minDate`/`maxDate` bounds when needed.
- Reuse `src/components/forms/` for labeled fields, selects, date fields, buttons, photo uploads, and form dialogs. `forms.css` supplies the shared form spacing, borders, and fixed header/footer layout.
- For every new tabular listing, use `src/components/tables/DataTable.tsx` with `useDraggableTable.ts`, `DataColumn<T>`, and a unique `stateKey`. The shared table supplies search, sorting, draggable/resizable columns, column visibility/reset, and `EnhancedPagination.tsx`; do not duplicate these controls in feature pages. Memoize columns and filtered data, provide stable row IDs, and use `TableRowActions.tsx` for row menus. `DraggableTable` is an alias of `DataTable`.
- Table layouts (column order, widths, visibility) persist under `teatime-table:<stateKey>`. Keep separate keys for separate lists. Use the shared pagination component for any additional paginated controls; page indices are zero-based and page size `-1` means all rows.
- Shared tables keep `status` and `actions` columns sticky on the right, with Actions at the outer edge. Use `pin: 'right'` in `DataColumn` for other status IDs (availability, audit, etc.); `pin: false` explicitly opts out. Pinned headers/cells share measured offsets, remain resizable and hideable, and stay outside the draggable column group. Keep this behavior in all future listings.
- For every new listing page (tables or cards), set `layout: 'listing'` on its route metadata in `navigation.tsx` and use `src/components/listing/ListingPage.tsx`. The app shell supplies the available viewport height and 8px side/bottom gutters without an outer card or nested padding. Keep the content scrollable inside that height.
- Use `src/components/listing/ListingToolbar.tsx` for listing search, filters, and actions; `DataTable` already uses it. Match Users and Employees: 6px vertical / 8px horizontal toolbar padding, 33px controls, search on the left and primary action on the right. Do not add a duplicate page heading. Add `CommonTabs` only when explicitly requested, with 6px above and below; Employees has no tabs. For card listings, use 8px content padding. For tables, fill the remaining height and keep pagination visible below the scroll area.
- Existing listing routes all use this pattern. For ordinary tables, prefer `RecordListing.tsx`: supply typed columns, records, a unique state key, optional filter definitions, actions, and dialogs. It composes the shared search, grouped filters, table, and pagination. Keep custom workflow pages on `ListingPage` / `ListingToolbar`; use `useListingFilters` for card filtering.
- Match dashboard cards in every listing: thin `appColors.dashboardBorder` borders, 4px corners, white surfaces, no shadows, 6px card gaps, compact labels, and MUI/Lucide icons. Use `ListingCard.tsx` for content cards and `ListingSummary.tsx` for KPI cards; preserve the common 8px listing/toolbar insets.
- All ERP create/edit/adjustment dialogs use `FormModal` with shared form fields, selects, switches, buttons, and `.erp-form-stack`. Use `validateNative` for simple required/min/max forms; retain explicit schema validation in complex forms. Use `FormPanel.tsx` and `layout: 'form'` for inline forms. Preserve demo fields and data until the user requests domain changes; never add a separate page-specific table or form system. The login retains its dedicated artwork and authentication form styling.
- Roles in `src/services/roleData.ts` and the ERP store control screen visibility through `useAccess.ts`; keep sidebar links, header shortcuts, and route access consistent. Use `useScopedErpStore.ts` for outlet-related screens so “All outlets” includes only the account's permitted outlets. The employee's home outlet is separate from a system user's `outletIds` access list.
- Keep dashboard cards compact, with thin borders, small corners, and no shadows. Use short labels without repeated metrics or descriptive subtitles. Put the hourly order chart in the third data row, after the KPI row and detail panels.
- Keep the login card compact and responsive. Preserve form validation, password visibility, and sign-in navigation.
- Use existing MUI or Lucide icons. Give icon-only controls accessible names. Connect visible controls to real actions.
- Add or update route metadata in `navigation.tsx` when changing navigable pages; preserve the `/menu` and `/user` aliases.

## Implementation and validation

- Keep changes scoped to the request and preserve existing user edits, including staged changes. Do not commit or stage work unless requested.
- Reuse shared components, domain types, stores, and API helpers. Match surrounding code conventions and avoid new dependencies for routine UI changes.
- The current login accepts schema-valid demo credentials and uses local storage. Do not describe it as production authentication or change the auth contract during a visual task.
- Known demo account emails sign in with their assigned role and outlet access; inactive accounts or roles cannot sign in. Users, roles, and employees remain in the in-memory demo store. Frontend route and outlet checks do not replace backend authorization.
- Some ERP data comes from `src/services/mockData.ts`; inspect the affected feature before assuming an API exists. Do not introduce fabricated live statuses.
- Keep TypeScript path aliases and Vite resolution consistent when adding imports. Preserve the Vite HMR settings.
- Run TypeScript checking and a production build after code changes. There is no automated test runner configured; do not claim a test suite ran.
- For navigation or layout changes, check desktop collapsed and expanded states, mobile dismissal and navigation, active routes, and horizontal overflow. Verify affected account and alert actions in a browser when available.
- Keep generated builds, dependency folders, screenshots, and temporary verification scripts out of source control. Report checks and any actual limitations accurately.

Filename convention: this root `AGENTS.md` supplies repository guidance using the standard supported name. See [official OpenAI documentation](https://learn.chatgpt.com/docs/agent-configuration/agents-md).
