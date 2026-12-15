# Setting up the base layout

## What I did

First I removed the header and footer from my default page, `src/pages/index.astro`, because I am going to use a layout instead. A base layout shows the same parts on every page, without me writing them again on each one.

A **layout** is a component that wraps a whole page. It holds the parts every page shares: the `<html>` and `<head>`, the header and the footer. Each page then only has its own content.

I don't delete `index.astro`. Astro makes my home page (`/`) from it, so deleting it would delete my home page. I only change what is inside it.

Then I made the folder and file for my layout:

```bash
mkdir -p src/layouts
touch src/layouts/Base.astro
```

### Step 1: Import what I need

The usual way, like I did before: I imported my styles, the header and the footer at the top of `Base.astro`:

```js
import '../styles/global.css';
import Header from '../components/Header.astro';
import Footer from '../components/Footer.astro';
```

I import `global.css` here instead of on each page, so every page that uses this layout gets my Tailwind styles.

### Step 2: What each page passes in

Every page needs its own title in the browser tab. So the layout asks each page for one:

```js
interface Props {
  title: string;
  description?: string;
}

const { title, description = 'Jirrum Space' } = Astro.props;
```

- **Props** are the values a page gives to the layout, like `<Base title="Home">`.
- `interface Props` lists them. `title` must be given. `description?` has a `?`, so it is optional.
- `Astro.props` is where the values arrive. If a page doesn't give a `description`, it is `'Jirrum Space'`.

### Step 3: The page around the content

Then I used them in the page:

```astro
<!doctype html>
<html lang="en" data-theme="dark">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{title} | Jirrum Space</title>
    <meta name="description" content={description} />
  </head>
  <body class="flex min-h-dvh flex-col bg-bg font-sans text-ink antialiased">
    <Header />
    <main class="flex-1">
      <slot />
    </main>
    <Footer />
  </body>
</html>
```

- `<title>{title} | Jirrum Space</title>` shows as "Home | Jirrum Space" in the browser tab.
- `<meta name="description">` is the short text search engines show under my page's link.
- `data-theme="dark"` turns on the dark colours from my `global.css`.

A **slot** (`<slot />`) is the spot where each page's own content goes. The layout is the same on every page, and the slot is the part that changes.

### Step 4: Keeping the footer at the bottom

These classes keep my footer at the bottom of the screen, even when a page is short:

- `min-h-dvh` makes the `<body>` at least as tall as the screen.
- `flex flex-col` stacks the header, the main part and the footer from top to bottom.
- `flex-1` on `<main>` makes the main part take all the space that is left, which pushes the footer down.

Now the `mt-auto` from my footer step works too, because the footer is inside this full-height `<body>`.

### Step 5: Use the layout on my home page

Before, my home page imported these itself:

```js
import '../styles/global.css';
import Header from '../components/Header.astro';
import Footer from '../components/Footer.astro';
```

Now the layout imports them, so I removed them from `index.astro`, together with the `<html>`, `<head>` and `<body>` parts. If I kept the header and footer there, my home page would show two headers and two footers: one from the layout and one from the page.

So I replaced everything in `src/pages/index.astro` with this:

```astro
---
import Base from '../layouts/Base.astro';
---

<Base title="Home" />
```

`<Base title="Home" />` has nothing inside it for now, because I will build the home page content later. When I do, it goes between `<Base title="Home">` and `</Base>`, and the layout puts it into the slot.

## How I checked

I ran `npm run build` and it built with no errors. Then I ran `npm run dev` and opened the page. It has the dark background, the header and the footer, and the browser tab says "Home | Jirrum Space".
