<a href="https://felix-ui.nbr8rcs5kh.workers.dev/components">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/overview-dark.png">
    <img src="./docs/images/overview-light.png" width="100%" alt="Felix UI — Compact React components built on Base UI. Browse the component gallery.">
  </picture>
</a>

<p align="center">
  <a href="https://felix-ui.nbr8rcs5kh.workers.dev"><strong>Website</strong></a> &nbsp; · &nbsp;
  <a href="https://felix-ui.nbr8rcs5kh.workers.dev/components">Playground</a> &nbsp; · &nbsp;
  <a href="#installation">Installation</a> &nbsp; · &nbsp;
  <a href="#components">Components</a> &nbsp; · &nbsp;
  <a href="./LICENSE">MIT</a>
</p>

**Felix UI** is a collection of 18 React components for compact interfaces. Try a toolbar, resize an inbox, or tune a slider. Then use the shadcn CLI to add the source to your project and change it there.

[Base UI](https://base-ui.com/) handles interactions such as keyboard navigation and focus. Felix UI adds shared styles, light and dark themes, and motion that respects reduced motion preferences.

## Quick start

Open [the component catalog](https://felix-ui.nbr8rcs5kh.workers.dev/components) and press <kbd>⌘</kbd> <kbd>K</kbd> or <kbd>Ctrl</kbd> <kbd>K</kbd> to search. In a [shadcn project](https://ui.shadcn.com/docs/installation), install a component directly from the [public registry](https://felix-ui.nbr8rcs5kh.workers.dev/r/registry.json).

```sh
npx shadcn@latest add https://felix-ui.nbr8rcs5kh.workers.dev/r/button.json
```

[Import the shared theme](#installation) once per project.

## Playground

Try [Sidebar](https://felix-ui.nbr8rcs5kh.workers.dev/components/sidebar). Switch folders, drag the divider to collapse the labels, then compare **Flat**, **Floating**, and **Inset** layouts. Open **Code** to inspect the example or **Reset** to start over.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/playground-dark.png">
  <img src="./docs/images/playground-light.png" width="100%" alt="Sidebar playground with a floating mailbox list and controls for layout, color, size, and labels.">
</picture>

## Installation

In a **React 19** project with **Tailwind CSS 4** and [shadcn configured](https://ui.shadcn.com/docs/installation), run the following command to install the toolbar.

```sh
pnpm dlx shadcn@latest add https://felix-ui.nbr8rcs5kh.workers.dev/r/toolbar.json
```

The CLI adds the component, a working example, shared utilities, and license files under your components directory. With the default aliases, import the theme once in `app/globals.css`. Adjust the relative path if your folders differ.

```css
@import "tailwindcss";
@import "../components/felix/theme.css";
```

The theme sets global colors and typography. Review [theme.css](./components/theme.css) if your app already defines those tokens.

```tsx
import FormatToolbar from "@/components/felix/examples/toolbar"

export default function Editor() {
  return <FormatToolbar edge="highlight" side="bottom" />
}
```

Edit [the example](./examples/toolbar.tsx) to change the actions, or compose your own controls with [Toolbar](./components/ui/toolbar.tsx).

## Components

Each link opens the source for a working example. Use the filename without `.tsx` as the registry name.

| Primitives | Compositions |
| --- | --- |
| [Button](./examples/button.tsx) | [Account switcher](./examples/account-switcher.tsx) |
| [Card](./examples/card.tsx) | [Category chips](./examples/category.tsx) |
| [Checkbox](./examples/checkbox.tsx) | [Color swatches](./examples/swatches.tsx) |
| [Code block](./examples/code-block.tsx) | [Copy button](./examples/copy-button.tsx) |
| [Input](./examples/input.tsx) | [Layout](./examples/layout.tsx) |
| [Ratio bar](./examples/ratio-bar.tsx) | [Slider](./examples/slider.tsx) |
| [Segmented control](./examples/tabs.tsx) | [Stepper](./examples/stepper.tsx) |
| [Sidebar](./examples/sidebar.tsx) | |
| [Switch](./examples/switch.tsx) | |
| [Toolbar](./examples/toolbar.tsx) | |
| [Tooltip](./examples/tooltip.tsx) | |

## Development

Run the playground and its component registry together with **Node.js 24** and **pnpm 12**.

```sh
git clone https://github.com/lumpinif/felix-ui.git
cd felix-ui
pnpm install --frozen-lockfile
pnpm dev -p 3418
```

Open [the component catalog](http://localhost:3418/components). Press <kbd>⌘</kbd> <kbd>K</kbd> or <kbd>Ctrl</kbd> <kbd>K</kbd> to search.

`pnpm dev` and `pnpm build` generate the registry in `public/r`. Run `pnpm registry` after editing components while the server is running. Check your changes with `pnpm typecheck` and `pnpm build`.

<details>
<summary><strong>Add a component</strong></summary>

1. Add the component to [components/ui](./components/ui) and a named default example to [examples](./examples). Use the same slug for the example file and catalog entry.
2. Register it in [the catalog](./lib/catalog.ts), [demo map](./components/demo.tsx), and [search](./components/search.tsx).
3. Add [playground controls](./components/settings.tsx), [usage](./lib/usage.ts), and [API details](./components/api-reference.tsx).
4. Check the gallery, detail page, keyboard navigation, and both themes. Install the generated JSON in a separate project and compare it with the preview.

</details>

<details>
<summary><strong>Host the registry</strong></summary>

Run `pnpm build:static` and serve the `out/` directory over HTTPS. The static export includes the website and all registry files. Set the registry homepage in `scripts/registry.mjs` to your own origin before building a fork. The installation commands on each page use the current site origin.

To use the public Felix UI registry with a project alias, merge this entry into the consuming project's `components.json`.

```json
{
  "registries": {
    "@felix": "https://felix-ui.nbr8rcs5kh.workers.dev/r/{name}.json"
  }
}
```

Run `pnpm dlx shadcn@latest add @felix/toolbar`. This alias only applies to projects that configure it.

</details>

## Credits and license

Created by [Felix Lu](https://github.com/lumpinif) and released under the [MIT License](./LICENSE).

Shared controls, hover behavior, and motion utilities build on [Fluid Functionalism](https://www.fluidfunctionalism.com/). Its [original MIT notice](./scripts/FLUID-LICENSE.txt) ships with each registry item. The code viewer uses [Shiki](https://shiki.style/) and draws on [Animate UI Code](https://animate-ui.com/docs/components/animate/code) and [Code Tabs](https://www.shadcn.io/components/code/code-tabs). [Project TOC](https://batuhankarasakal.github.io/tableofcontent/demo/) informed the documentation navigation.
