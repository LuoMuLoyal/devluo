# devluo_vue3 Project Guidelines

This project is a single-page application built with Vue 3, Vite, TypeScript, Vue Router, and Pinia.

## Code Style
- Use Vue 3 Composition API with `<script setup>` syntax for all components.
- Use TypeScript for all logic, ensuring strict typing.
- Prefer explicit imports from `vue`, `vue-router`, and `pinia`.

## Architecture
- **State Management**: Pinia stores are located in `src/stores/` (e.g., `counter.ts`). Keep global state explicit and modular.
- **Routing**: Vue Router is configured in `src/router/index.ts`.
- **Components**: UI components belong in the `src/` directory, structured logically (e.g., views, components).

## Build and Test
Always use `npm` for dependency management and scripts.

- **Start Dev Server**: `npm run dev`
- **Build Project**: `npm run build` (runs `vue-tsc` for type-checking before Vite build)
- **Unit Tests**: `npm run test:unit` (runs Vitest in `src/__tests__/`)
- **E2E Tests**: `npm run test:e2e` (runs Playwright in `e2e/`)
- **Linting**: `npm run lint` (runs ESLint)

## Conventions
- Use `.spec.ts` for unit test files.
- Keep unit and component tests close to the code in `src/__tests__/` or alongside components.
- End-to-end testing with Playwright focuses on the fully built app or dev server via the `e2e/` folder.
