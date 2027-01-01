# Contributing

Thanks for wanting to help improve the Help Desk System! This project is
released under the [MIT License](./LICENSE). By contributing, you agree that
your contributions will be licensed under the same terms.

## Requirements

- **Node.js 22.5+** and **npm** (download from the [Node.js official site](https://nodejs.org/)).
- **Git** for cloning and pushing your work.

## Getting Started

Clone the repository and install dependencies in the root, `client/`, and
`server/` folders:

```bash
git clone https://github.com/Blazey485/HelpDesk-System.git
cd HelpDesk-System
npm install
cd client && npm install
cd ../server && npm install
```

For details on running the frontend and backend locally, see the
[README](./README.md#running-locally).

## Rules

1. **Naming:** Use `camelCase` for variables shared across multiple files.
   - `helloWorld` ✅
   - `HelloWorld` ❌
   - `hello_world` ❌
2. **Pull requests:** Write a clear, detailed summary of what changed. If you
   get stuck describing it, catch me at school and walk me through it ✌️

## Commit message rules

Use Conventional Commits so commit history is easy to scan.

Format: `<type>(<optional-scope>): <short imperative summary>`

- `feat`: New features or user-facing capabilities (`feat(auth): add passkey login`)
- `fix`: Bug fixes or visual defects (`fix(modal): prevent corner clipping`)
- `refactor`: Code changes that neither fix a bug nor add a feature
- `style`: Formatting or non-behavioral CSS tweaks (`style(button): increase border radius`)
- `chore`: Build config, maintenance, or dependency updates
- `docs`: Documentation changes
- `test`: Adding or updating tests

For a bug in styling, use `fix(ui): ...` or `fix(style): ...` instead of `style` so it shows up as a defect.

### Examples

- `feat(modal): add close button`
- `fix(ui): prevent corner clipping`
- `chore(deps): bump vite to 6.x`

### Commit body (optional)

Add a second `-m` flag for context, trade-offs, or why the change was needed:

```bash
git commit -m "feat(auth): add passkey login" -m "Adds WebAuthn sign-in behind the existing auth flow."
```

## Before Pushing to a Branch

- `npm install` in the repo root
- Commit the setup files first (config, hook, workflow)
- Teammates merge/push their open work before the big format commit
- `npm run format` <- before `git add`
- `git add .`
- `git commit -m "message"`
- `npm run format:check` passes with no complaints
- Make a messy edit, press Ctrl+S, run `git diff`: only the messy edit shows up
- `git push` to your branch

## Pull Request Checklist

- [ ] Changes follow the naming rules above
- [ ] `npm run format:check` passes
- [ ] The pull request title and description clearly summarize the changes
- [ ] Linked issue or context is included when relevant

## Troubleshooting

- **Wrong Node version:** Check `node -v` and upgrade to **22.5+** if needed.
- **Port already in use (`5173`, `5174`, or `8080`):** Stop the other running dev process or configure the port in the respective app.
- **Install errors / stale lockfiles:** Delete `node_modules` in the affected folder (`client`, `server`, or root) and re-run `npm install`.
