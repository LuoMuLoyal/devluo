# devluo

`devluo` is a Nuxt 4 personal site project with a signal-station visual style, animated homepage graph, and node-driven content pages.

## Features

- Nuxt 4 architecture with file-based routing.
- Dynamic node pages:
- `/projects/[node]`
- `/logs/[node]`
- `/method/[node]`
- `/contact/[node]`
- Compatibility redirect for legacy query-style links like `?node=...`.
- Supports both SSR build and static generation.

## Tech Stack

- Nuxt 4
- Vue 3
- Pinia
- TypeScript

## Project Structure

- `app/app.vue`: global viewport shell and transitions
- `app/pages/index.vue`: animated signal graph home page
- `app/pages/**/[node].vue`: node content pages
- `docs/nuxt-migration-plan.md`: migration notes and checklist

## Local Development

```bash
npm install
npm run dev
```

Default local URL: `http://localhost:3000`

## Build and Validate

```bash
npm run type-check
npm run build
npm run generate
```

- `build`: produces SSR runtime output in `.output/server`
- `generate`: produces static deploy output in `.output/public`

## Open Source Notes

- License: [MIT](./LICENSE)
- Contribution guide: [CONTRIBUTING.md](./CONTRIBUTING.md)
- Issues: [GitHub Issues](https://github.com/LuoMuLoyal/devluo/issues)

## Acknowledgements

Built and maintained by LuoMuLoyal.
