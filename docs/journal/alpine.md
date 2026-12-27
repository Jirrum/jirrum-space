# Setting up Alpine.js

## Why now

My header's phone menu and project dropdown were always open, and both the hamburger icon and the X were showing. The `x-data`, `x-show` and `x-on` parts in my header are Alpine instructions, and without Alpine the browser ignores them. So I added Alpine before building more pages, to make my header work first.

Astro sends no JavaScript to the browser by default. Alpine.js is a small library that adds behaviour right inside my HTML, like opening and closing a menu.

## What I did

### Step 1: Install Alpine

First I installed Alpine and its Astro integration:

```bash
npm install @astrojs/alpinejs alpinejs
```

- `alpinejs` is Alpine itself.
- `@astrojs/alpinejs` is the integration that adds Alpine to every page of my Astro site.

### Step 2: Add the integration

In `astro.config.mjs` I imported the integration and added it to `integrations`, next to my icons:

```js
import alpinejs from '@astrojs/alpinejs';
```

```js
integrations: [alpinejs(), icon()],
```

Now Alpine runs on every page, and my header's `x-data`, `x-show` and `x-on` work.

### Step 3: Hide the menus until Alpine starts

In `src/styles/global.css` I added:

```css
[x-cloak] {
  display: none !important;
}
```

My menus have `x-cloak` on them. This rule hides them until Alpine has started. When Alpine starts, it removes `x-cloak` and takes over showing and hiding them. Without this, the menus would flash open for a moment every time the page loads.

`!important` gives this rule priority over any other rule that sets the same thing. Tailwind classes like `flex` or `block` also set `display`. If an element with `x-cloak` had one of them, that class could take priority without `!important` and show the menu before Alpine starts. With `!important`, `x-cloak` always hides it.

## How I checked

I ran `npm run build` and it built with no errors. Then I ran `npm run dev`:

- On a narrow window, the phone menu starts closed and only the hamburger icon shows. Clicking it opens the menu and changes it to an X.
- On a wide window, the project dropdown opens when I point at "Projects" and closes when the mouse leaves the header.
- Pressing Escape closes both.

On a wide window, the dropdown is closed when the page loads:

![The page on a wide window, with the dropdown closed](images/alpine-desktop-closed.png)

When I point at "Projects", the dropdown opens with three of my projects:

![The project dropdown open after pointing at Projects](images/alpine-desktop-dropdown.png)

On a narrow window, the phone menu is closed and only the hamburger icon shows:

![The header on a narrow window, with the phone menu closed](images/alpine-mobile-closed.png)

When I click the hamburger icon, the menu opens and the icon changes to an X:

![The phone menu open, with the X icon](images/alpine-mobile-open.png)
