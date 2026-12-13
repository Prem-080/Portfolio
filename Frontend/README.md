# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Coding statistics

The coding card reads the public Codolio profile API on page load, when the tab
becomes visible, and every five minutes while visible. It counts questions across
linked platforms, contest entries, and unique days with submissions. No API key
or backend is required; the public API currently permits cross-origin requests.

`src/components/coding/codingProfiles.json` holds the initial numeric snapshot.
Successful requests replace it in memory; a failed or malformed response leaves
the last successful values visible. Requests time out after ten seconds and are
cancelled when the component unmounts. Codolio controls how fresh its underlying
platform data is, and its public response schema may change.

Run `npm test` for aggregation and request failure checks, `npm run lint`, and
`npm run build` before publishing changes.
