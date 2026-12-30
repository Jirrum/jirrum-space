# Building the site search

## What it does

The magnifying glass in my header opens a search box over the page. I can also open it from anywhere with **Ctrl K** (**⌘ K** on a Mac).

- With nothing typed, it shows the sections of my home page and my main pages.
- When I type, it searches everything: sections, pages, courses, lessons, projects and blog posts.
- **↑** and **↓** move between results, **Enter** opens one, and **Esc** or a click outside closes the box.

![The search box open over my home page](images/search.png)

My site has no server, so the search can't ask a database. Instead, Astro makes a list of everything when it builds the site, and puts that list inside the page. Alpine then filters the list in the browser while I type.

## What I did

First I made the two files:

```bash
touch src/lib/search.ts src/components/Search.astro
```

### Step 1: The list of things to find

In `src/lib/search.ts` I describe one result:

```ts
export interface SearchItem {
  title: string;
  text: string;
  type: string;
  href: string;
  start?: boolean;
  find: string;
}
```

- `title` is the big text, and `text` is the small line under it.
- `type` is the label on the right, like `Section`, `Page` or `Post`.
- `href` is where the result goes when I open it.
- `start` marks the results that show before I type anything.
- `find` holds all the words that can match this result, in lowercase.

My home page sections and my main pages are written by hand, because they aren't in a content collection. Each one can have extra `keywords`, so searching "email" still finds Contact:

```ts
{
  title: 'Contact',
  text: 'Email me or copy my address',
  type: 'Section',
  href: '/#contact',
  keywords: 'email message hire get in touch',
},
```

The rest comes from my content, with the same helpers my pages use: `getCourses`, `getProjects` and `getPosts`. A new blog post shows up in the search by itself, with nothing to change here.

- A **lesson** uses its `searchHint` as the small line if it has one, otherwise its `summary`. Its `keywords` and its course's name are added to `find`, so "pixel" finds every lesson of Chat with Pixel.
- A **project** adds its type and tools.
- A **post** adds its tags.

At the end, `getSearchItems` joins the title, text, type and keywords into `find` and makes it lowercase, so the browser doesn't have to do that on every key press.

### Step 2: Put the list in the page

At the top of `src/components/Search.astro` I turn the list into JSON:

```js
const items = JSON.stringify(await getSearchItems()).replace(/</g, '\\u003c');
```

The `replace` matters: if a title ever had `</script>` in it, the browser would end my script there and break the page. `\u003c` is another way to write `<` that JSON still reads correctly.

Then I put it in a script tag that only holds data:

```astro
<script is:inline type="application/json" x-ref="index" set:html={items} />
```

- `type="application/json"` tells the browser not to run it.
- `is:inline` tells Astro to leave it as it is.
- `x-ref="index"` lets Alpine find it.

### Step 3: The search logic

I added the logic to `src/alpine.js`, next to my other Alpine parts, as `Alpine.data('search', ...)`. It keeps four things: `open`, the `query` I typed, which result is `active`, and the `items`.

When it starts, it reads the list from the script tag:

```js
this.items = JSON.parse(this.$refs.index.textContent);
```

`results` does the searching. It splits what I typed into words, and a result only stays if **every** word is in its `find`. So "chat pixel" finds Chat with Pixel, even though the words aren't next to each other. Then it puts the best matches first: a title that starts with my first word, then a title that has one of my words, then the rest.

- `show()` opens the box, clears the old search, stops the page behind it from scrolling, and puts the cursor in the input.
- `hide()` closes it and lets the page scroll again.
- `move(1)` and `move(-1)` go down and up. At the bottom it goes back to the top. It also scrolls the list so the active result is always visible.
- `go(item)` closes the box and opens the result's page.

### Step 4: The search box

The outer `div` in `Search.astro` uses the logic and listens for the ways to open it:

```astro
<div
  x-data="search"
  x-on:open-search.window="show()"
  x-on:keydown.ctrl.k.window.prevent="open ? hide() : show()"
  x-on:keydown.meta.k.window.prevent="open ? hide() : show()"
>
```

- `open-search` is the event my header's search button sends.
- `ctrl.k` and `meta.k` are the shortcuts. `meta` is the ⌘ key on a Mac. `prevent` stops the browser's own Ctrl K, which jumps to the address bar in some browsers.

Inside it, a dark blurred layer covers the page (`fixed inset-0 bg-black/60 backdrop-blur-sm`). `x-on:click.self="hide()"` closes the box only when I click that layer itself, not the box on top of it.

The input uses `x-model="query"`, so `results` updates on every key. `keydown.down`, `keydown.up` and `keydown.enter` call `move` and `go`.

The results are a `<template x-for>`. The active one gets `bg-accent-soft`, and `x-on:mousemove="active = i"` moves it to the result under my mouse. If nothing matches, it says so instead of showing an empty box.

The bottom row shows the keys. It's `hidden sm:flex`, because phones have no arrow keys.

### Step 5: For screen readers

- The box is `role="dialog"` with `aria-modal="true"`, so screen readers know it's on top of the page.
- The input is a `combobox` that controls the `listbox` of results, and every result is an `option`.
- `aria-activedescendant` points at the active result, so a screen reader reads it when I press ↑ or ↓, while the cursor stays in the input.

### Step 6: Add it to every page

In `src/layouts/Base.astro` I put `<Search />` right after `<Header />`. Every page uses this layout, including the course pages, so the search works everywhere.

## How I checked it

1. I ran `npm run build` and `npm run preview`, then pressed Ctrl K on the home page. The box opened with my sections and pages.
2. I typed "freelance". Only Life of a Freelancer stayed, and Enter opened it.
3. I typed "contact" on a blog post and pressed Enter. It went back to my home page and scrolled to Contact.
4. I typed "zzzz" and saw the "No results" message.
5. On a phone-sized screen, the box fit the width and the key hints were hidden.

## Problems I hit

Right after I started the preview, my first test pressed Ctrl K and nothing opened. The page was still loading, and Alpine hadn't started yet, so nothing was listening for the shortcut. After waiting a moment, it worked every time.
