🇳🇴 [NORSK VERSJON](./README.no.md)

# Help Desk System

A ticketing system currently under development under the **[MIT License](./LICENSE)** feel free to use and adapt the code. As of December 20, 2026, it is primarily built for our school's esports team.

## Project Structure

```text
HelpDesk-System/
├── client/        # Frontend application (Vite / dev server on ports 5173 & 5174)
├── server/        # Backend API (dev server on port 8080)
└── package.json   # Root workspace / scripts
```

## Getting Started

### Requirements

- **Node.js 22.5+** and **npm** (download from the [Node.js official site](https://nodejs.org/)).
- **Git** (optional, for cloning instead of downloading a ZIP).

### Installation

Clone the repository with Git:

```bash
git clone https://github.com/Blazey485/HelpDesk-System.git
```

Or [download the ZIP archive](https://github.com/Blazey485/HelpDesk-System/archive/refs/heads/main.zip) and extract it.

Open a terminal in the project folder:

```bash
cd "path/to/HelpDesk-System"
```

Install dependencies in the root folder, then in `client/` and `server/`:

```bash
npm install
cd client && npm install
cd ../server && npm install
```

### Running Locally

You need **two terminal windows** running at the same time:

1. **Frontend** (`client/`):

   ```bash
   cd client
   npm run dev
   ```

   The frontend includes two views:
   - **User portal (forum/tickets):** `http://localhost:5173/` — where end users submit their tickets.
   - **Admin portal:** `http://localhost:5174/admin` — where admins manage and administer tickets.

2. **Backend** (`server/`):
   ```bash
   cd server
   npm run dev
   ```
   Runs at `http://localhost:8080/api`

## Contributing & Rules

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the full contribution guidelines.

1. **Naming:** Use `camelCase` for variables shared across multiple files.
   - `helloWorld` ✅
   - `HelloWorld` ❌
   - `hello_world` ❌
2. **Pull requests:** Write a clear, detailed summary of what changed. If you get stuck describing it, catch me at school and walk me through it ✌️

### Before pushing to branch

- `npm install` in the repo root
- Commit the setup files first (config, hook, workflow)
- Teammates merge/push their open work before the big format commit
- `npm run format` <- before `git add`
- `git add .`
- `git commit -m "message"`
- `npm run format:check` passes with no complaints
- Make a messy edit, press Ctrl+S, run `git diff`: only the messy edit shows up
- `git push` to your branch

## Troubleshooting

- **Wrong Node version:** Check `node -v` and upgrade to **22.5+** if needed.
- **Port already in use (`5173`, `5174`, or `8080`):** Stop the other running dev process or configure the port in the respective app.
- **Install errors / stale lockfiles:** Delete `node_modules` in the affected folder (`client`, `server`, or root) and re-run `npm install`.

## Where the Files Are Located

### Client (`client/src/`)

Most frontend code lives under `client/src/` (confirm where `forum.jsx`'s CSS files sit so the path matches your repo). `Admin.jsx` uses Tailwind.

- `Admin.jsx` — Admin view for managing tickets and updating their status.
- `App.jsx` — Originally planned as a login page, now unused; safe to ignore.
- `forum.jsx` — User-facing form/page for submitting tickets.
- `main.jsx` — Entry point where the app is rendered.

### Server (`server/`)

- `index.js` — Combines and mounts the route modules.
- `routes/` — Route handlers (`GET`, `POST`, `PATCH`).
- `database.js` — SQLite table setup.
- `uploads/` — Uploaded ticket images.
- `tickets.db` — SQLite database file storing tickets.
