# Setting up icons

## What I did

First I installed `astro-icon` and the Heroicons icon set using npm, instead of pasting SVG code by hand, so I don't hard-code the icons:

```bash
npm install astro-icon@^1.2.0 @iconify-json/heroicons@^1.2.3
```

- `astro-icon` gives me an `<Icon />` component for my pages.
- `@iconify-json/heroicons` is the set of icons itself: every Heroicon, ready to use by name.

Next I looked at `astro.config.mjs`. I imported the icon integration and added `integrations: [icon()],` inside `defineConfig(...)`, so I can use icons on any page:

```js
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://jirrum-space.vercel.app', // I will change this later to my updated URL
  integrations: [icon()],
  vite: { plugins: [tailwindcss()] },
});
```

An **integration** is a plugin for Astro. It adds a feature to the whole project, so I only set it up once here, not on every page.

Then I tried it in `src/pages/index.astro`, the default page I already have, to see if it works.

I imported the component, which lets me use icons directly in the page:

```astro
import {Icon} from 'astro-icon/components';
```

Then I made a basic hamburger menu icon:

```astro
<Icon name="heroicons:bars-3" class="m-5 h-8 w-8 text-black" />
```

- `name="heroicons:bars-3"`: the part before the `:` is the icon set, the part after is the icon's name. I can find names at [heroicons.com](https://heroicons.com).
- `h-8 w-8` sets the size, and `m-5` adds space around it.
- `text-black` sets the colour, because the icon is drawn with the text colour. I picked black because my page background is still white.

When the site is built, the icon becomes a real `<svg>` inside my HTML, so the browser doesn't download a separate file.

And it works! I'm going to use it later in the navbar, as the menu button on small screens.

## Tip

If it doesn't work:

1. Check that every file is saved.
2. Stop the dev server with `Ctrl + C`.
3. Run `npm run build`. It checks every page and shows the error clearly.
4. Fix the error, then start the server again with `npm run dev`.

`npm run dev` doesn't need a build first; I only build here to find the error. Restarting also matters because Astro only reads `astro.config.mjs` when the server starts.

## How I checked

The hamburger icon shows on my home page.
