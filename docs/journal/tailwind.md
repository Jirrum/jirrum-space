# Setting up Tailwind

## What I did

First I installed Tailwind using Git Bash in the VS Code terminal:

```bash
npm install tailwindcss@^4.3.5 @tailwindcss/vite@^4.3.5
```

This installs two packages: `tailwindcss` itself, and `@tailwindcss/vite`, the plugin that connects Tailwind to Vite (the tool Astro uses to build the site). The `@^4.3.5` pins version 4, so I get the same version the guide uses.

Then inside my `astro.config.mjs` I replaced the code with this:

```js
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://jirrum-space.vercel.app', // I will change this later to my updated URL
  vite: { plugins: [tailwindcss()] },
});
```

### How the config works, in small words

- `import { defineConfig } from 'astro/config';` brings in Astro's helper for writing the settings. It also gives my editor autocomplete for every option.
- `import tailwindcss from '@tailwindcss/vite';` brings in the Tailwind plugin I just installed.
- `export default defineConfig({ ... })` is the settings object Astro reads when it starts.
- `site` is the address my site will live at. Astro uses it later to build full links, for example for SEO and the sitemap.
- `vite: { plugins: [tailwindcss()] }` tells Vite to run Tailwind while building. Tailwind reads my files, finds the classes I use, like `text-purple-500`, and writes only the CSS for those.

After that I created a folder inside the `src` folder using the command:

```bash
mkdir -p src/styles
```

`mkdir` makes a folder. `-p` also creates any missing parent folders, and doesn't complain if the folder already exists.

Inside `styles` I created a file using:

```bash
touch src/styles/global.css
```

`touch` creates an empty file (or updates the time on one that exists).

Then I wrote the stylesheet inside `global.css`.

### Each part of global.css

**1. Load Tailwind**

```css
@import 'tailwindcss';
```

Brings all of Tailwind into this file. Without this line, classes like `text-purple-500` do nothing.

**2. Make `dark:` follow my own switch**

```css
@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));
```

Normally `dark:` classes follow the computer's dark mode setting. This line changes the rule: `dark:` applies when the page has `data-theme="dark"` on it. Later, a toggle button can switch the theme just by changing that attribute.

**3. My design tokens**

```css
@theme {
  --font-sans: ...;
  --color-bg: oklch(100% 0 0);
  ...
}
```

`@theme` is where Tailwind v4 keeps the design settings, in CSS instead of a config file. Every variable here becomes classes:

- `--color-bg` gives me `bg-bg`, `text-bg`, `border-bg` and so on.
- `--color-ink` is the main text colour, `--color-muted` the softer text, `--color-accent` the blue for links and buttons.
- `--color-accent-fill` is a darker blue, only for filled backgrounds with white text on top, like the square behind my logo and the active filter pill. My normal blue is too light behind small white text. See [Getting a perfect Lighthouse score](lighthouse.md).
- `--font-sans` sets the default font. `--font-apple` gives me a `font-apple` class.

The colours use `oklch(lightness chroma hue)`. The first number is how light the colour is, so making a darker or lighter version is just changing that number.

Note: `Instrument Sans` is only named here. The font isn't loaded yet, so the browser falls back to the system font until the fonts step.

**4. Dark colours**

```css
[data-theme='dark'] {
  --color-bg: oklch(14.5% 0 0);
  ...
}
```

The same variables with dark values. When `data-theme="dark"` is on the page, these replace the light ones, so every `bg-bg` and `text-ink` switches colour without changing any class.

**5. Base styles**

```css
@layer base {
  html {
    scroll-behavior: smooth;
  }
  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }
  }
  * {
    scrollbar-width: thin;
    scrollbar-color: ...;
  }
  [data-theme='dark'] {
    color-scheme: dark;
  }
}
```

`@layer base` is where I put the starting styles for the whole page. They're like defaults: if I add a Tailwind class to an element, the class takes over.

- `scroll-behavior: smooth` makes links like `#contact` glide to their section instead of jumping.
- The `prefers-reduced-motion` part turns that off for people who set their computer to reduce motion.
- `scrollbar-width` and `scrollbar-color` make the scrollbars thin and light, so they don't stand out. The part you drag is a soft grey, and the space behind it is see-through.
- `color-scheme: dark` tells the browser that my page is dark. Then the things the browser makes by itself, like checkboxes, text boxes and scrollbars, also turn dark, so they match my page.

Inside the default page, `index.astro` in the `src/pages` folder, I imported `global.css` so I can use Tailwind:

```astro
---
import '../styles/global.css';

const welcome_message = `Welcome to Jirrum's Space`;
---

<h1 class="text-2xl text-purple-500 bg-black text-center p-10">{welcome_message.toLocaleUpperCase()}</h1>
```

I created a basic `const` called `welcome_message` and rendered its value inside the `h1` tag with `{ }`. Then I used basic JavaScript to make it all uppercase.

- The part between the `---` fences runs when the site is built, not in the browser. The browser only gets the finished HTML: `WELCOME TO JIRRUM'S SPACE`.
- `{welcome_message}` puts the value of the variable into the HTML.
- `toLocaleUpperCase()` turns the text into capital letters.

## What confused me

My first test was `<h1 class="text-purple-500">`, but when I saved it, the purple did not render. Tailwind was installed correctly, so I checked my files again. Then I realized that no page imported `global.css`, so the browser never got Tailwind's CSS. Once I imported the stylesheet in my page, the purple showed up.

## How I checked

`npm run build` finished without errors, and the heading shows in purple, centred, on black.
