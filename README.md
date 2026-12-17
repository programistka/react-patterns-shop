# react-patterns-shop

Example code for the blog series on design patterns in React at [programistka.com](https://programistka.com) (in Polish).

Every post has its own branch. The `main` branch is the starting point: a small shop with a product page.

| Post | Branch |
| --- | --- |
| [Wzorce projektowe w React: wstęp do serii](https://programistka.com/wzorce-projektowe-w-react-wstep/) | `main` |
| [Compound components](https://programistka.com/wzorce-projektowe-w-react-compound-components/) | `compound-components` |
| [Headless komponenty i custom hooki](https://programistka.com/wzorce-projektowe-w-react-headless-komponenty-i-custom-hooki/) | `headless-hooks` |
| Komponent kontrolowany i niekontrolowany | `controlled-uncontrolled` |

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

## Headless hooks, commit by commit

The `headless-hooks` branch starts from `compound-components`.

1. `Add cart and QuantityStepper with a compact variant`: the starting point, one component with two layouts chosen by a `variant` prop.
2. `Extract quantity logic into useQuantity`: a custom hook with the value, clamping and the typed draft.
3. `Add spinbutton semantics and keyboard support`: `role="spinbutton"`, `aria-value*` attributes, arrow keys, Home and End, following the WAI-ARIA APG Spinbutton pattern.
4. `Return element props from useQuantity`: the hook returns ready-made props for the label, the input and both buttons.
5. `Replace QuantityStepper with product and cart views`: two components with different markup built on the same hook.
6. `Add useQuantity and quantity view tests`: `renderHook` for the hook, React Testing Library for both views.

## Controlled and uncontrolled, commit by commit

The `controlled-uncontrolled` branch starts from `headless-hooks`.

1. `Support uncontrolled mode in useQuantity`: the hook accepts `value` or `defaultValue` and keeps its own state when `value` is undefined.
2. `Extract useControllableState`: the controlled/uncontrolled logic moves to a small reusable hook.
3. `Use uncontrolled quantity in a product form`: the product page drops its `useState` and reads the quantity from `FormData`.
4. `Warn when switching between controlled and uncontrolled`: a development-only warning, as React does for inputs.
5. `Add controllable state and product form tests`: both modes, the warning and the product form.
