<p align="center">
    <img width="440" src="public/oruga-tailwind-full.png" />
</p>

<p align="center">
  <i><a href="https://tailwindcss.com/" target="_blank">Tailwind</a> theme for <a href="https://oruga-ui.com" target="_blank">Oruga</a></i>
</p>

<p align="center">
    <a href="https://www.npmjs.com/package/@oruga-ui/theme-tailwind"><img src="https://img.shields.io/npm/v/@oruga-ui/theme-tailwind.svg?logo=npm" /><a>
    <a href="https://www.npmjs.com/package/@oruga-ui/theme-tailwind"><img src="https://img.shields.io/npm/dt/@oruga-ui/theme-tailwind.svg" /></a>
    <a href="https://discord.gg/RuKuBYN"><img src="https://img.shields.io/badge/chat-on%20discord-7289DA.svg?logo=discord" /></a>
    <a href="https://ko-fi.com/mlmoravek"><img src="https://img.shields.io/badge/ko--fi-donate-%23FF5E5B?style=flat&logo=ko-fi&logoColor=white" /></a>
</p>

### Install

```sh
npm install @oruga-ui/theme-tailwind
```

or

```sh
yarn add @oruga-ui/theme-tailwind
```

### Configure

```js
import { createApp } from "vue";
import App from "./App.vue";

// import Oruga
import Oruga from "@oruga-ui/oruga-next";

// import Oruga Tailwind theme config
import { tailwindConfig } from "@oruga-ui/theme-tailwind";

// import Oruga Tailwind theme styling
import "@oruga-ui/theme-tailwind/style.css";

createApp(App).use(Oruga, tailwindConfig).mount("#app");
```

Please note, this package can be used without importing any other Oruga styling or theme.

### Dark mode

The theme uses Tailwind `dark:` variants. By default Tailwind 4 applies them via `prefers-color-scheme` (the system setting), so nothing is needed to follow the OS.

To switch manually (Light / Dark / Auto), redefine the `dark` variant in the CSS that is processed by Tailwind together with the theme, e.g. class based:

```scss
@forward "@oruga-ui/theme-tailwind/scss/theme-build";

@custom-variant dark (&:where(.dark, .dark *));
// or attribute based: @custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));
```

and toggle the class (or attribute) on `<html>`; for Auto, compute it from `matchMedia("(prefers-color-scheme: dark)")`. See `src/composables/useColorScheme.ts` and `src/assets/scss/demo.scss` of the demo for a complete example. Also set `color-scheme` on `<html>` for native form controls and scrollbars.

### Customization (SASS/SCSS)

<!-- Customization code goes here -->

### Override default config

In case you want to replace the default style of a component you can override or add new classes changing `tailwindConfig`; more details about components customization on https://oruga-ui.com/documentation/configuration.html

```js
import { createApp } from "vue";

import Oruga from "@oruga-ui/oruga-next";
import { tailwindConfig } from "@oruga-ui/theme-tailwind";

import "@oruga-ui/theme-tailwind/style.css";

const customThemeConfig = {
    ...tailwindConfig,
    checkbox: {
        override: true,
        rootClass: "checkbox",
    },
};

createApp(App).use(Oruga, customThemeConfig).mount("#app");
```

## Contributors

Thank you to everyone involved for improving this project, day by day 💚

<a href="https://github.com/oruga-ui/theme-tailwind">
  <img
  src="https://contrib.rocks/image?repo=oruga-ui/theme-tailwind"
  />
</a>

[Complete list](CONTRIBUTORS.md).

## Credits

Logo designed by [mouadTaoussi](https://github.com/mouadTaoussi)

## License

Code released under [MIT](https://github.com/oruga-ui/theme-tailwind/blob/master/LICENSE) license.
