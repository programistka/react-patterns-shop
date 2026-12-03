# react-patterns-shop

Example code for the blog series on design patterns in React at [programistka.com](https://programistka.com) (in Polish).

Every post has its own branch. The `main` branch is the starting point: a small shop with a product page.

| Post | Branch |
| --- | --- |
| [Wzorce projektowe w React: wstęp do serii](https://programistka.com/wzorce-projektowe-w-react-wstep/) | `main` |
| Compound components | `compound-components` |

## Running

```bash
pnpm install
pnpm dev
pnpm test
```

## Compound components, commit by commit

1. `Set up shop with a config-driven Tabs component` (on `main`): the starting point, tabs configured with an array of items.
2. `Add Tabs context and useTabsContext hook`: shared state and a hook that throws outside `Tabs.Root`.
3. `Add Tabs.Root`: the component that holds the state and provides the context.
4. `Add Tabs.List, Tabs.Tab and Tabs.Panel`: the parts, linked by `value` and wired with ARIA attributes.
5. `Add keyboard navigation to Tabs`: arrow keys, Home and End, following the WAI-ARIA APG Tabs pattern.
6. `Use compound Tabs on the product page`: the product page switches to the new API and `ConfigTabs` is removed.
7. `Add Tabs tests`: Vitest and React Testing Library.
