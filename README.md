# Typescript React Template

![Node CI](https://github.com/lawvs/typescript-react-template/workflows/Node%20CI/badge.svg)

a boilerplate for Typescript React project

## Features

- Equip with Typescript, React, Styled components
- Test with Vitest and view the [coverage report](https://lawvs.github.io/typescript-react-template/coverage/lcov-report/index.html)
- Build with Vite
- Support SSR
- Support CI/CD
- Lint with ESLint, Airbnb's rules, and Prettier

## Development and builds

- `pnpm dev` starts Vite on port 3000 with React Fast Refresh.
- `pnpm build` creates a client-rendered app in `dist/`.
- `pnpm build:ssr` prerenders the app and its styles, then hydrates it in the browser.
- `pnpm build:static` prerenders the app without client JavaScript.

Set `PUBLIC_URL` to the deployment URL to serve assets under its path. Assets use relative paths by default. Set `CI=true` to generate source maps and a bundle report at `dist/report.html`.

## Linting

Run `pnpm lint` to check the project or `pnpm lint:fix` to apply automatic fixes. The `typescript` alias provides the TypeScript 6 API required by typescript-eslint. `pnpm typecheck` uses the TypeScript 7 `tsc` binary from `@typescript/native`.

## License

MIT
