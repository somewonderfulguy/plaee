# Plaee Frontend Assignment

A Next.js application that replicates the core Polymarket browsing experience: event cards, category pages, event detail pages, live price updates, loading states, and a dark Polymarket-inspired UI.

## Tech stack

- Next.js App Router
- React
- TypeScript
- TanStack Query
- CSS Modules
- Storybook

## Getting started

```bash
# Install dependencies:
pnpm dev

# Run the development server:
pnpm dev
```

Open http://localhost:3000.

Other commands:

```bash
# Run Storybook:
pnpm storybook

# Run quality checks:
pnpm check

# Build production version:
pnpm build
```

## Available pages

```
/          - all open events
/crypto    - crypto events
/sports    - sports events
/politics  - politics events
/event/:id - event detail page
```

## Data source

The application uses Polymarket Gamma API:

```
https://gamma-api.polymarket.com/events?closed=false
https://gamma-api.polymarket.com/events/slug/:slug
```

The list pages fetch open events from the Gamma API. Category pages pass `tag_slug` to request category-specific events.

Event detail pages fetch a single event by slug and render available markets/outcomes with current implied probabilities.

## Architecture

The project uses a feature-oriented structure.

```
src/
  app/          - Next.js routing layer only
  app-core/     - root layout, global providers, app shell
  components/   - shared components
  features/     - business/domain features
  styles/       - global/reset styles
  utils/        - shared utilities
```

### `/src/app`

The `app` directory is intentionally thin. Route files mostly re-export pages from feature modules.

Example:

```TypeScript
export { EventsPage as default } from '@/features/events'
```

This keeps framework routing separate from feature implementation and makes the codebase easier to reorganize later.

### `src/features/events`

The main domain feature. It contains:

- API access
- API response types
- event grid
- event cards
- event detail page
- market/outcome UI

### `src/features/crypto`, `src/features/sports`, `src/features/politics`

Small category page features. They reuse the shared EventsGrid from the events feature and pass a category filter.

### `src/components`

Shared UI components that are not tied to the events domain, such as:

- `Title`
- `Skeleton`
- `ErrorMessage`

Domain-specific components such as `EventCard` and `MarketOutcomeRow` stay inside `features/events`.

## Server/client data flow

The first request is done on the server to render initial content quickly.

After hydration, TanStack Query takes over on the client using `initialData` from the server response.

The client then polls for updates every 3 seconds.

```
Server fetch
  -> initial page render
  -> client hydration
  -> TanStack Query polling
  -> UI updates without page refresh
```

The polling function runs through the server side to avoid browser CORS issues with the external API.

##Realtime approach

The assignment allows WebSocket updates or a convincing simulation.

For this implementation, realtime behavior is implemented with TanStack Query polling:

- event lists are refreshed every 3 seconds
- event detail data is refreshed every 3 seconds
- updated prices/probabilities are reflected without a page refresh
- loading and error states are handled

I chose polling because it is simple, reliable for this task, and enough to demonstrate live UI updates without adding unnecessary infrastructure.

## UI approach

The UI is inspired by Polymarket's dark theme:

- dark app shell
- category navigation
- market cards
- probability/chance visualization
- event detail page with market outcome rows
- skeleton loading states
- responsive grid layout

Only the dark theme is implemented to keep the scope focused.

## Storybook

Storybook is included for isolated UI development. It was used mainly to build and polish reusable visual components such as cards and skeletons.

Run it with:

```bash
pnpm storybook
```

## State management

No global client state manager was introduced.

TanStack Query is used for server state: fetching, caching, polling, loading states, and error states.

Jotai was not added because the current scope does not require independent global client state. The main state in this assignment is remote API data, which fits TanStack Query better

## Trade-offs and limitations

- WebSocket integration was not implemented; realtime behavior is simulated with polling.
- Trading actions are visual only and do not submit real orders.
- Historical price charts are not implemented.
- The UI mirrors the Polymarket experience, but it is not a full product clone.
- API response parsing is based on the current Gamma API response shape.
- Only the requested core categories are implemented.
- Dark theme only.

## Notes

The focus of this implementation is:

- clean feature-based structure
- Polymarket-like UI
- server/client rendering split
- live updates through polling
- clear separation between shared UI and domain-specific components
