# szym-ui

A personal UI kit for my websites: 43 styled, accessible React components with light and dark themes.

**[Documentation and live demos](https://podwyszynskiszymon-dolar.github.io/szym-ui/)**

## Use it

You need React 19 and Tailwind CSS 4.

1. Download `szym-ui-0.1.0.tgz` from the [latest release](https://github.com/podwyszynskiszymon-dolar/szym-ui/releases/latest) into your website, for example into `vendor/`.
2. Run `npm install ./vendor/szym-ui-0.1.0.tgz`.
3. Add the theme to your main CSS file:

```css
@import "tailwindcss";
@import "szym-ui/theme.css";
```

```tsx
import { Button } from "szym-ui";

<Button variant="outline">Visit the shop</Button>;
```

## Work on it

You need Node 22.18 or newer.

```bash
npm install
npm run dev
```

The docs open at `http://localhost:3000/szym-ui/`. To see component changes as you make them, also run `npm run dev:ui` in a second terminal.

| Command | What it does |
| --- | --- |
| `npm test` | Runs the component tests |
| `npm run typecheck` | Checks types. Needs a build first |
| `npm run lint` | Checks the code for mistakes |
| `npm run build` | Builds the package and the docs |
| `npm run preview -w docs` | Serves the built docs as GitHub Pages does |

### Where things are

```
packages/ui          The szym-ui package
  src/components     One folder per component
  src/lib            Shared styles and helpers
  src/styles         Design tokens for both themes
  test               Tests
apps/docs            The documentation site
  content            Guides and component pages
  demos              Live examples, also shown as code
```

### Add a component

1. Create `packages/ui/src/components/<name>/<name>.tsx` and export it from `src/index.ts`.
2. Add a test in `packages/ui/test`.
3. Add `demos/<name>.tsx` and `content/components/<name>.mdx` in `apps/docs`, and list the page in `lib/nav.ts`.

### Release

1. Change the version in `packages/ui/package.json` and `apps/docs/package.json`, and in the install instructions.
2. Run `npm install` and describe the changes in `CHANGELOG.md`.
3. Push a matching tag, such as `v0.2.0`. GitHub builds the package and attaches it to a release.

## Credits

The look and the list of components are heavily inspired by [Bits UI](https://github.com/huntabyte/bits-ui) by Hunter Johnston. This project is separate code for React and isn't connected to it. Behaviour comes from [Base UI](https://base-ui.com) and [React Aria](https://react-aria.adobe.com).

[MIT licence](LICENSE)
