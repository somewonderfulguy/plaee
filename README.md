## Getting Started

Run the development server:

```bash
pnpm dev
```

## Architecture

### `/src/app`

To avoid messy file structure. `/app` directory is used only as router keeping it as slim as possible.

### `/src/features`

To organize code by business domain. `/features` directory is used to group related components, pages, and utilities.

## Task comments

- Storybook is used to develop components in isolation with ease. To run it, use `pnpm storybook` command (port 6006).
- Polling is implemented with 3 second interval using TanStack Query. To bypass CORS limitations, Server Action is used.
- Jotai is skipped. No real need to introduce any state management library for this task, except TanStack Query.
- Polymarket has light/dark themes. In this task only dark theme was implemented.
- Both mobile & desktop supported.
