# Task Management Dashboard

A responsive task management interface for creating, viewing, editing, filtering, and deleting tasks. The application uses a table on larger screens and switches to card-based task views on mobile screens.

## Features

- Create a new task
- View complete task details
- Edit existing tasks
- Delete tasks
- Search tasks by title
- Filter tasks by status or priority
- Sort task results
- Switch between table and card views on desktop
- Use card view on mobile devices
- Open search, filters, and sorting through a mobile header menu

## Technology Used

- React 19
- TypeScript
- Vite
- Tailwind CSS
- TanStack React Query
- TanStack React Table
- React Router
- React Hook Form
- Yup
- Axios
- Zustand
- Base UI and shadcn-style components
- Sonner notifications
- Lucide icons

## Error Handling

A React error boundary wraps the application from the root, so rendering and
lifecycle errors in the app display a recovery screen instead of a blank page.
The error details are logged to the browser console, and users can retry
rendering with the **Try again** button. Error boundaries do not catch errors
from event handlers or asynchronous work; handle those in the relevant
callbacks or data-fetching logic.

The task route is loaded on demand and uses React Suspense to show a loading
state while its code loads. Task API requests retain their existing query
loading UI.

## Getting Started

### Requirements

- Node.js 18 or newer
- npm

### Install the project

```bash
npm install
```

### Configure the API

The API base URL is read from `VITE_API_URL`.

The current `.env` file uses MockAPI:

```env
VITE_API_URL="https://6b183a84130972d84bdd2abb.mockapi.io"
```

If the environment variable is not provided, Axios uses:

```text
http://localhost:3000
```

A local `db.json` file is included. To start a local JSON API:

```bash
npx json-server db.json
```

Then use this value in `.env`:

```env
VITE_API_URL="http://localhost:3000"
```

Restart the Vite development server after changing environment variables.

### Start the application

```bash
npm run dev
```

Open the URL displayed by Vite, normally:

```text
http://localhost:5173
```

## Available Scripts

| Command           | Purpose                                             |
| ----------------- | --------------------------------------------------- |
| `npm run dev`     | Start the Vite development server                   |
| `npm run build`   | Run TypeScript checks and create a production build |
| `npm run lint`    | Run ESLint                                          |
| `npm run preview` | Preview the production build locally                |
| `npm run format`  | Format source files with Prettier                   |

## How the Interface Works

### Desktop

Desktop users can select:

- **Table view** for structured task rows
- **Card view** for task cards in a grid

The selected view is stored in a shared Zustand store. It is not currently persisted after a page refresh.

### Mobile

Below the `md` Tailwind breakpoint, or approximately `768px`, the application automatically displays card view. The table is hidden to avoid forcing users to scroll horizontally.

The task header also moves search, status, priority, sorting, and view controls into a mobile menu. This keeps the main task area compact on smaller screens.

## Task API

The frontend communicates with the API through Axios.

| Method   | Endpoint     | Purpose           |
| -------- | ------------ | ----------------- |
| `GET`    | `/tasks`     | Retrieve tasks    |
| `GET`    | `/tasks/:id` | Retrieve one task |
| `POST`   | `/tasks`     | Create a task     |
| `PUT`    | `/tasks/:id` | Update a task     |
| `DELETE` | `/tasks/:id` | Delete a task     |

Each task currently contains:

```text
id
title
description
status
priority
dueDate
createdAt
```

The task list request forwards supported URL query parameters to the API:

- `search`
- `status`
- `priority`
- `sortBy`
- `order`
- `page`
- `limit`

## Project Structure

```text
src/
├── App.tsx                 # Application routing
├── main.tsx                # React entry point
├── features/
│   └── Task/
│       ├── api/            # API calls and endpoint definitions
│       ├── components/     # Task, card, and dialog components
│       ├── columns/        # Table column configuration
│       ├── hooks/          # Task queries and mutations
│       ├── schema/         # Form validation schema
│       └── types/          # Task and component types
├── pages/
│   └── Task/               # Route-level task page
└── shared/
    ├── components/         # Reusable layouts, tables, dialogs, and UI
    ├── hooks/              # Shared hooks
    ├── provider/           # React Query and application providers
    ├── constants/          # Routes and dropdown options
    └── types/              # Shared TypeScript types
```

## Data Flow

1. `Task` requests task data through `useGetTaskDetails`.
2. The hook reads filters and sorting from the browser URL.
3. TanStack Query sends the request to the configured API.
4. The returned tasks are passed to the table or card component.
5. Create, update, and delete mutations call the corresponding API endpoint.
6. After a successful mutation, the task collection is invalidated and refetched.
7. Sonner displays success or error notifications.

## Task Form

Task forms use React Hook Form and Yup validation.

A task form contains:

- Title
- Description
- Status
- Priority
- Due date

The same dialog component handles create, edit, and view states. In view mode, the form fields are disabled and no update action is shown.

## Responsive Design

The responsive behavior uses Tailwind CSS breakpoints:

- **Below `md`**: task cards are shown and header controls collapse
- **`md` and above**: the user can choose table or card view

The mobile and desktop task renderings share the same task data and dialog actions.

## Development Notes

- Keep `VITE_API_URL` aligned with the API used for the application.
- MockAPI and local JSON Server may contain different data and return different ID formats.
- The list query requests up to 50 records.
- Search, filters, sorting, and page state are represented in URL parameters.
- Table pagination is handled by `DatatableWithAutoPagination`.
- React Query cache refreshes are triggered after task mutations.

## Production Build

Create a production build:

```bash
npm run build
```

Vite writes the generated files to `dist/`.

Preview the build locally:

```bash
npm run preview
```
