# Horse Manager

A horse management app built with React, TypeScript, and Vite.

## Features

- List all horses with pagination and type classification (Horses / Ponies)
- View horse details
- Add and edit horses with form validation
- Compare two horses side-by-side

## Prerequisites

- [Node.js](https://nodejs.org/)
- [pnpm](https://pnpm.io/)
- [Docker](https://www.docker.com/)

## API setup

The app requires a local API running on port `3016`. Pull and start the Docker image:

**Intel / AMD:**
```bash
docker pull firstaml/horse-test:latest
docker run -p 3016:3016 firstaml/horse-test:latest
```

**Apple M1 / M2:**
```bash
docker pull firstaml/horse-test:arm64
docker run -p 3016:3016 firstaml/horse-test:arm64
```

## Getting started

```bash
pnpm install
pnpm dev
```

## Running tests

```bash
pnpm test
```

## Tech stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [TanStack Router](https://tanstack.com/router) — file-based routing
- [TanStack Query](https://tanstack.com/query) — data fetching and caching
- [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/)
