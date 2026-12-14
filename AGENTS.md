# Development workflow for OpenCode

## Project context

- This is a mobile-first Expo/React Native application. `index.ts` registers `App.tsx`, `src/HomeScreen.tsx` composes the screen and `src/ExpensesDrawer.tsx` renders the drawer. Local data lives in `src/data/`.
- Run the setup, emulator and verification commands from the repository root; see [README.md](README.md).
- Before changing an Expo, EAS or React Native API, check the installed Expo SDK major in `package.json` and consult the matching [Expo SDK reference](https://docs.expo.dev/versions/). Use `npx expo install <package>` for Expo-compatible dependency versions and `npx expo-doctor` to diagnose SDK or configuration issues.
- Configure generated `ios/` and `android/` projects through `app.json` and config plugins. Expo Go only supports native modules bundled with it; use a development build if a change requires an additional native module.
- The prototype has one screen and does not use a router. Keep screen composition in `HomeScreen.tsx` and view-independent rules outside the components.

## Before editing

- Read the task, acceptance criteria, project docs, and relevant code. Check the Git working tree when available and preserve existing changes.
- Use the brief named in the current request. If none is named, read `docs/task-brief.md` when it exists and applies to the request. Use it for scope and acceptance criteria; the current request takes precedence. [The brief template](docs/task-brief-template.md) is only a starting point for writing a brief.
- Keep changes scoped to the outcome. Reuse existing code and follow repository conventions.

## Architecture

- In an existing project, follow its architecture and dependency boundaries. Introduce a new pattern only when there is a concrete benefit for this change.
- In a new project, start with the stack's standard scaffold and group related code by feature as the project grows. Keep entry points focused on wiring. Separate domain rules from UI or transport and keep I/O at the edges when those concerns exist.
- Prefer straightforward dependencies and small, cohesive modules. Add a layer or abstraction when it solves a real problem, such as isolating I/O or avoiding duplication of a business rule.

## Tests and verification

- Add or update tests when behavior changes. For a bug fix, write a regression test that fails before the fix when practical. For a feature, cover the main user path and relevant failure or boundary cases.
- Follow the repository's test conventions. Prefer tests of observable behavior, with unit tests for nontrivial rules and integration tests where components must work together.
- Run targeted tests first, then the project's relevant test suite, type check, lint, or build. For changes that depend on a browser, device, or other runtime, also exercise the normal user flow when available.
- If tests cannot be added or run, state the concrete blocker and report any manual verification separately. Never report a check as passed based on inspection alone.

## Git workflow

- Follow the repository's existing branch, commit, and pull request conventions. Use the defaults below when the repository has no convention.
- Name branches `<type>/<short-kebab-case-summary>`, for example `feat/add-task-filters`, `fix/restore-scroll`, or `docs/update-setup`.
- Use Conventional Commits: `<type>(<optional-scope>): <imperative summary>`, for example `feat(tasks): add status filters` or `fix: restore scroll position`. Common types: `feat`, `fix`, `docs`, `refactor`, `test`, `build`, `ci`, and `chore`.
- Keep each commit focused on one logical change. Before committing, inspect `git status` and `git diff --cached` and confirm that the commit contains only the intended changes.
- Keep working on the current branch unless asked to create or switch branches. Commit, push, or open a pull request only when requested. Ask before rewriting history or discarding changes.
- When opening a pull request, use the repository template if available. Otherwise, describe the outcome, why it is needed, and how it was verified.

## Delegation and handoff

- When the user requests delegation, use the built-in `explore` subagent for code discovery, `reviewer` for diff review, or `verifier` for running checks. Give each a concrete scope and bring its findings back to the main conversation. The implementing agent owns adding and updating tests.
- Use `/review-diff` and `/verify` to invoke those subagents directly. Pass any task brief path, diff range, or relevant user flow as arguments so the child session can find the context.
- Summarize the outcome, tests added or updated, checks run, and remaining limitations. Ask before publishing or making destructive changes.
