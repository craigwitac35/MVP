# Contributing to Recovery App

Thank you for your interest in contributing. Please read these guidelines before opening issues or pull requests.

## Branch naming

| Type | Pattern |
|---|---|
| Feature | `feature/<short-description>` |
| Bug fix | `fix/<short-description>` |
| Chore / refactor | `chore/<short-description>` |
| Documentation | `docs/<short-description>` |

Examples:
- `feature/checkin-form`
- `fix/streak-calculation`
- `chore/update-dependencies`

## Pull request expectations

- Branch off `develop`, not `main`
- Keep PRs focused — one feature or fix per PR
- Fill in the PR template completely
- Require at least 1 review before merging
- Squash merge is the default strategy

## Coding style

- TypeScript with strict mode enabled
- Functional React components with hooks
- Zod schemas for all form validation
- Feature-based folder structure — keep business logic in `src/features/`
- Shared presentational components go in `src/components/`
- Use `cn()` from `src/lib/utils/cn.ts` for conditional class names
- Format with Prettier before committing (`npm run format`)
- Lint with ESLint before committing (`npm run lint`)

## Testing expectations

- Unit tests for utility functions (streak calculation, date helpers, etc.)
- Integration tests for API routes and form submissions
- E2E tests for critical user flows (auth, check-in, journal)
- Tests live in the `tests/` directory matching the same structure as `src/`

## Commit message style

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add daily check-in form
fix: correct streak calculation for timezone edge case
chore: update shadcn/ui components
docs: add database schema notes
```
