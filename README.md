# Storybook dark-mode Docs heading-shift reproduction

This repository reproduces a Docs layout issue when switching themes dynamically with `@storybook-community/storybook-dark-mode`.

> The following screenshots clearly show the issue:

Before switching the theme:

![Before switching the theme](./Before-switching-theme.png)

After switching the theme:

![After switching the theme](./After-switching-theme.png)

## Environment

The reproduction pins the relevant packages:

- Storybook `10.3.6`
- React `19.2.5`
- `@storybook-community/storybook-dark-mode` `7.1.1`
- `@storybook/addon-docs` `10.3.6`

## Run

```sh
pnpm install
pnpm storybook
```

Then open:

```txt
http://localhost:6006/?path=/docs/issue-reproduction--docs
```

## Reproduction steps

1. Open the `Issue / Reproduction` Docs page.
2. Make the browser wide enough for the long `h1` to wrap onto two visual lines. If it does not wrap, make the browser slightly narrower.
3. Toggle the Storybook dark/light mode using the toolbar button.
4. Observe the long `h1`.

## Actual result

Only the first visual line of the long markdown heading shifts horizontally. The second visual line remains aligned.

## Expected result

The heading layout should remain stable when the Docs theme changes.

## Proposed fix

The proposed CSS fix is included in:

```txt
.storybook/docs-anchor-layout-fix.css
```

To validate the fix locally, uncomment this line in `.storybook/preview.ts`:

```ts
// import './docs-anchor-layout-fix.css';
```

The fix keeps the heading anchor in the DOM and only preserves its intended layout:

```css
.sbdocs-content :is(h1, h2, h3, h4, h5, h6) > a:first-child[href^="#"] {
  margin-left: -24px !important;
}
```
