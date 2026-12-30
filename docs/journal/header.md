# Setting up the header

## What I did

First I made the folders and files I need for this step:

```bash
mkdir -p src/data
touch src/data/nav.ts
mkdir -p src/assets/images/projects
mkdir -p src/components
touch src/components/Header.astro
```

This is how it looked in my terminal:

![The commands I ran in my terminal](images/header-terminal.png)

- `src/data/` is for plain data, like the list of links in my menu.
- `src/assets/images/projects/` is for my project pictures.
- `src/components/` is for parts of the page I can reuse, like the header.

`mkdir -p` makes the folder, and any missing folders above it, without an error if it already exists.

### The menu links

In `src/data/nav.ts` I wrote the list of links for my menu:

```ts
export const links = [
  { href: '/#about', label: 'About' },
  { href: '/projects/', label: 'Projects', menu: true },
  { href: '/courses', label: 'Courses' },
  { href: '/skills', label: 'Skills' },
  { href: '/experience', label: 'Experience' },
  { href: '/blog/', label: 'Blog' },
];
```

- `href` is where the link goes. `/#about` means the home page, scrolled to the part with `id="about"`. `/skills` means my Skills page, the page Astro makes from `src/pages/skills.astro`.
- `label` is the text people see.
- `menu: true` marks the one link that opens the dropdown with my projects.

I keep the links in their own file so I only change them in one place. The header uses the same list twice: once for the big screen menu and once for the phone menu.

### My project pictures

I moved pictures of my own projects into `src/assets/images/projects/` and renamed them in lowercase with dashes:

- `social-media-prototype.jpg`
- `oee-charge-system.jpg`
- `edica-drone.jpg`

Lowercase names with dashes are the usual style for the web. Windows doesn't care about capital letters in file names, but the servers websites run on do, so `Drone.jpg` and `drone.jpg` would be two different files there.

### The header, step by step

I built the header in small steps and checked the page after each one, instead of writing it all at once.

#### Step 1: Import what I need

In `src/components/Header.astro` I imported everything the header needs at the top:

```js
import { Image } from 'astro:assets';
import { links } from '../data/nav';
import { getProjects, projectUrl } from '../lib/projects';

import { Icon } from 'astro-icon/components';
```

I start with the links. I use the icons and my projects later, in steps 4 and 5.

`getProjects` reads my projects from the projects collection, the same list the Projects page uses. I explain it in [Building the projects pages](projects.md). The `<Image />` component from `astro:assets` makes each picture smaller and faster to load when Astro builds the site.

#### Step 2: Show the links first

Before any styling, I wanted to see if my links show up on my default page, `index.astro`. So I made the header show all the links from `nav.ts`:

```astro
<header>
  <nav>
    <ul>
      {links.map((link) => (
        <li>
          <a href={link.href}>{link.label}</a>
        </li>
      ))}
    </ul>
  </nav>
</header>
```

`links.map(...)` goes through my list and makes one link for each item, so I don't write six links by hand.

To see it, I put the header on `src/pages/index.astro`. I removed my test heading and the hamburger icon from the icons step, because the header will have its own menu icon:

```astro
<h1 class="text-2xl text-purple-500 bg-black text-center p-10">{welcome_message.toLocaleUpperCase()}</h1>
<Icon name="heroicons:bars-3" class="h-8 w-8 m-5 text-black" />
```

I also removed the `Icon` import and the `welcome_message` line, because nothing uses them anymore. Then I imported the header and put it at the top of the page:

```astro
---
import '../styles/global.css';
import Header from '../components/Header.astro';
---

<html lang="en">
  <head>
    <meta charset="utf-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="icon" href="/favicon.ico" />
    <meta name="viewport" content="width=device-width" />
    <meta name="generator" content={Astro.generator} />
    <title>Astro</title>
  </head>
  <body>
    <Header />
  </body>
</html>
```

This is only to test it. Later the header will go in a layout, so every page gets it. Why? Because writing the same header again on every page makes more work for me and makes the site harder to maintain: one change would mean editing every page. That is why the header is a component: I write it once and reuse it everywhere, and when I change it, every page changes too.

The links showed up on the page, so I moved on to styling.

#### Step 3: Style the top bar

I gave the header classes so it looks like a real navigation bar (shortened, without the Alpine parts from step 4):

```astro
<header class="font-apple sticky top-0 z-50 border-b border-border bg-surface/80 backdrop-blur-md">
```

- `sticky top-0` keeps the header at the top of the screen when I scroll.
- `z-50` puts it above the rest of the page.
- `bg-surface/80` is my `--color-surface` colour from the `@theme` block in `src/styles/global.css`, at 80% opacity. It is a very light grey in light mode and a dark grey in dark mode. `backdrop-blur-md` blurs whatever scrolls behind it.

Inside the `<nav>` I put the name of my website, "Jirrum Space", on the left, after my logo: a blue square with a white **J** and a planet orbiting it, where the planet is also the dot of the "j". The same logo is the icon on the browser tab (`public/favicon.svg`). "Jirrum" is my nickname. The logo is `aria-hidden="true"`, so screen readers only read the name. Clicking it goes back to the home page (`href="/"`). Then I put the links in the middle, and the search button, the "Get in touch" button and the menu button on the right. `justify-between` pushes them apart.

My logo is an SVG drawn right in the header, not a picture file:

```astro
<svg viewBox="0 0 64 64" class="h-6 w-6 shrink-0" aria-hidden="true">
  <rect width="64" height="64" class="fill-accent-fill" />
  <ellipse
    cx="32"
    cy="32"
    rx="27"
    ry="11"
    fill="none"
    stroke="#fff"
    stroke-opacity=".35"
    stroke-width="2.5"
    transform="rotate(-30 32 32)"
  />
  <path d="M42 14V38A11 11 0 0 1 20 38" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" />
  <circle cx="55.4" cy="18.5" r="3.5" fill="#fff" />
</svg>
```

- `viewBox="0 0 64 64"` means I draw on a 64 × 64 grid. `h-6 w-6` then shrinks it to 24 pixels, and it stays sharp at any size.
- `rect` is the blue square. `fill-accent-fill` uses my darker blue, so white on it is easy to read.
- `ellipse` is the orbit, tilted with `rotate(-30 32 32)`. It's see-through white (`stroke-opacity=".35"`), so it stays behind the J.
- `path` draws the J with one thick line: `M42 14` starts at the top, `V38` goes straight down, and `A11 11 0 0 1 20 38` curves to the left to make the hook. `stroke-linecap="round"` rounds both ends.
- `circle` is the planet. It sits on the orbit, right where the dot of a lowercase "j" would be.
- The letter is drawn with lines, not typed with a font, so it looks the same on every device.

`public/favicon.svg` is the same drawing with the colour written as `#0065d2`, because a favicon can't use my Tailwind classes. I made `favicon.ico` (16, 32 and 48 pixels) and `apple-touch-icon.png` (180 pixels) from it.

The search button opens my site search. It sends an `open-search` event with `$dispatch`, and the search box listens for it. I wrote how the search works in [search.md](search.md).

The links use `hidden md:flex`: they are hidden on small screens and show from the `md` size (768px wide) and up.

#### Step 4: The project dropdown

This is where the pictures come in. When I move the mouse over "Projects", I want a dropdown to show three of my projects with their pictures. When the mouse leaves, it hides again.

First I got my projects from the projects collection and kept the first three:

```js
const projects = (await getProjects()).slice(0, 3);
```

`getProjects()` gives them sorted by their `order`, and `.slice(0, 3)` keeps the first three. To change which ones show here, I change the `order` in their files.

Each card shows the project's picture, `name`, `type` as a small pill, and `summary`. It links to the project's own page with `projectUrl(project.id)`, and "View all projects" links to `/projects/`. The dropdown shows each one with `projects.map(...)`, the same way as the links.

To open and close it, there are two different things called `menu`:

- **`menu: true` in `nav.ts`** marks which link opens the dropdown. Only "Projects" has it, and it never changes.
- **`menu` in `x-data`** is the switch that shows or hides the dropdown. It starts as `false`, so the dropdown is hidden.

```astro
<header
  x-data="{ open: false, menu: false }"
  x-on:mouseleave="menu = false"
  ...
>
```

```astro
<li x-on:mouseenter={link.menu ? 'menu = true' : 'menu = false'}>
```

When the mouse goes over a link, the header checks that link's `menu` from `nav.ts`. If it's "Projects", the switch turns on and the dropdown shows. When the mouse goes over any other link, or leaves the header, the switch turns off.

#### Step 5: The phone menu

On small screens the links are hidden, so the hamburger icon from my icons step opens a phone menu instead. Clicking it flips the `open` switch. Here is the button, shortened (the full code is in `Header.astro`):

```astro
<button type="button" aria-label="Toggle menu" x-on:click="open = !open" class="md:hidden">
  <Icon name="heroicons:bars-3" x-show="!open" class="h-4 w-4" aria-hidden="true" />
  <Icon name="heroicons:x-mark" x-show="open" x-cloak class="h-4 w-4" aria-hidden="true" />
</button>
```

- `md:hidden` shows the button only on small screens, the opposite of the links.
- When the menu is closed, the hamburger icon shows. When it's open, it changes to an X.
- `aria-label` gives the button a name for screen readers, because it has no text.

This is a good part of the project for learning how a layout responds to different screen sizes.

`x-data`, `x-show` and `x-on` all belong to Alpine.js. I haven't added Alpine yet, so for now the dropdown and the phone menu don't open and close.

## My mistake

In step 2, the first time, I imported the header with curly braces:

```js
import { Header } from '../components/Header.astro';
```

The page showed this error:

```
Unable to render Header because it is undefined!
Did you forget to import the component or is it possible there is a typo?
```

The right way is without the curly braces:

```js
import Header from '../components/Header.astro';
```

An `.astro` file exports only one thing, the component itself. This is called a **default export**, and I import it without curly braces. I can give it any name.

Curly braces mean "get the thing with this exact name from inside the file". `Header.astro` has nothing named `Header` inside it, so I got `undefined`.

`nav.ts` is different. It has `export const links`, which is a **named export**, so there I do need the curly braces:

```ts
import { links } from '../data/nav';
```

So the rule is:

- A component (`.astro` file): no curly braces.
- Something the file exports by name with `export const`: curly braces, with the same name.

## How I checked

I ran `npm run build` and it built with no errors. Then I ran `npm run dev` and opened the page:

- The top bar shows my nickname, the links, the search icon and "Get in touch".
- When I make the window narrow, the links hide and the hamburger icon shows.
- The project dropdown stays open on a wide window, and the phone menu stays open on a narrow one, with both the hamburger icon and the X showing. This is expected: Alpine.js is what hides and shows them, and I haven't added it yet.

On a wide window, with the links in the middle and the project dropdown open underneath:

![The header on a wide window, with the project dropdown open](images/header-desktop.png)

On a narrow window, with the phone menu open and both icons showing:

![The header on a narrow window, with the phone menu open](images/header-mobile.png)
