# Typescript React Template

![Node CI](https://github.com/lawvs/typescript-react-template/workflows/Node%20CI/badge.svg)

a boilerplate for Typescript React project

## Features

- Equip with Typescript, React, Styled components
- Test with Vitest and view the [coverage report](https://lawvs.github.io/typescript-react-template/coverage/lcov-report/index.html)
- Build with Vite
- Support SSR
- Support CI/CD
- Lint with ESlint and Airbnb's style sheet

## Tests

Run `pnpm test` for watch mode or `pnpm test:ci` for a single run with coverage. Open `coverage/lcov-report/index.html` to inspect the results.

## Development and builds

- `pnpm dev` starts Vite on port 3000 with React Fast Refresh.
- `pnpm build` creates a client-rendered app in `dist/`.
- `pnpm build:ssr` prerenders the app and its styles, then hydrates it in the browser.
- `pnpm build:static` prerenders the app without client JavaScript.

Set `PUBLIC_URL` to the deployment URL to serve assets under its path. Assets use relative paths by default. Set `CI=true` to generate source maps and a bundle report at `dist/report.html`.

## License

MIT
