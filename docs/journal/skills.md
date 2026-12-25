# Setting up the Skills page

## The pattern

This is my first page built from data. It has three parts:

- **Data** in `src/data/skills.ts`: the list of my skills.
- **Markup** in `src/components/SkillCard.astro`: how one skill card looks.
- **A page** in `src/pages/skills.astro`: it joins them and shows one card per skill.

To add a skill later, I only add it to the list. I don't touch any HTML.

## What I did

First I made the files for this page:

```bash
touch src/data/skills.ts
touch src/components/SkillCard.astro
touch src/pages/skills.astro
touch src/alpine.js
```

### Step 1: The data

In `src/data/skills.ts` I first described what one skill looks like, using **types**:

```ts
export type Group = {
  title?: string;
  tools: string[];
  more?: boolean;
};

export type Color = 'blue' | 'violet' | 'emerald' | 'amber' | 'pink' | 'orange' | 'red' | 'cyan' | 'lime' | 'sky';

export type Skill = {
  id: string;
  title: string;
  icon: string;
  color: Color;
  size: 'full' | 'half' | 'third';
  featured?: boolean;
  description?: string;
  groups: Group[];
};
```

- A **type** describes what a piece of data must look like. If I make a typo, like `size: 'halve'`, TypeScript shows an error before the page breaks.
- `?` means the field is optional. A skill can have a `description`, but it doesn't have to.
- `'full' | 'half' | 'third'` means only these three values are allowed.
- `icon` is a Heroicon name, like `heroicons:puzzle-piece`. I use Heroicons for every card, so all my icons look the same.
- A **group** is a set of tools with an optional title, like "Languages". `more: true` adds an "and more" bubble at the end.

Then I wrote my list of skills, `skills: Skill[]`, which means "a list of skills". For example:

```ts
{
  id: 'video-editing',
  title: 'Video Editing',
  icon: 'heroicons:video-camera',
  color: 'red',
  size: 'third',
  groups: [{ tools: ['CapCut'] }],
},
```

At the end I added two counts:

```ts
export const toolCount = (skill: Skill) => skill.groups.reduce((sum, g) => sum + g.tools.length, 0);
export const totalTools = new Set(skills.flatMap((s) => s.groups.flatMap((g) => g.tools))).size;
```

**`toolCount`** counts the tools in one skill, for the number on each card. Take my Data Analytics skill:

```ts
groups: [
  { title: 'Analysis', tools: ['Google Sheets', 'SQL', 'Python'] },
  { title: 'Notebooks', tools: ['Google Colab'], more: true },
],
```

`reduce` goes through the groups one by one and keeps a running total, `sum`, that starts at `0`:

- first group: `0 + 3 = 3`
- second group: `3 + 1 = 4`

So the card says "4 tools".

**`totalTools`** counts all my tools on the whole page, in two steps:

1. `flatMap` collects every tool from every group of every skill into one long list. That list has repeats, because some tools are in more than one skill. Python, for example, is in Fullstack, AI Chatbot and Data Analytics.
2. `new Set(...)` keeps each value only once, so the repeats are gone. `.size` is how many are left.

So Python counts as one tool, not three.

### Step 2: The skill card

`src/components/SkillCard.astro` shows one skill. The page gives it two props:

```js
interface Props {
  skill: Skill;
  delay?: number;
}
```

`skill` is the data from step 1. `delay` is for the fade-in in step 4.

**Size.** On big screens the page is a grid of 12 columns. The card turns its `size` into how many columns it takes:

```js
const span = { full: 'lg:col-span-12', half: 'lg:col-span-6', third: 'lg:col-span-4' }[skill.size];
```

This is a **lookup**: an object with one entry per size, and `[skill.size]` picks the entry whose name matches. If `skill.size` is `'half'`, it picks `'lg:col-span-6'`. It's a short way to write "if full, then this; if half, then that". I use the same pattern for the colours below and for the widths on the page.

So a `full` card takes the whole row, two `half` cards fit in one row, and three `third` cards fit in one row.

**The icon.** The card turns the icon name from the data into a real icon with the `Icon` component from my icons step:

```astro
<Icon
  name={skill.icon}
  class:list={['h-7 w-7 text-muted transition-colors duration-300', palette.icon]}
  aria-hidden="true"
/>
```

So `icon: 'heroicons:puzzle-piece'` in `skills.ts` becomes the puzzle icon on the Problem Solving card. It starts grey (`text-muted`), and `palette.icon` gives it its colour on hover (see **Colour** below).

**The big number.** Full and half cards also show their tool count as a big, faint number in the top right corner:

```js
const large = skill.size !== 'third';
```

`large` is `true` for every card that isn't a third. Third cards are too small for the big number, so they only show the small "4 tools" line. `large` also makes the title bigger (`text-2xl` instead of `text-xl`).

**Tool count.** The card uses `toolCount` from step 1 to show how many tools the skill has:

```astro
<p class="mt-0.5 text-sm text-muted">
  {count} {count === 1 ? 'tool' : 'tools'}
</p>
```

`count === 1 ? 'tool' : 'tools'` picks the right word, so a skill with one tool says "1 tool", not "1 tools".

**Colour.** Each card's icon is grey and takes its colour when I hover over the card. I wrote out every colour's classes in full:

```js
const palette = {
  blue: { icon: 'group-hover:text-blue-400', glow: 'bg-blue-500/20' },
  violet: { icon: 'group-hover:text-violet-400', glow: 'bg-violet-500/20' },
  // ...one line for each colour
}[skill.color];
```

Tailwind only makes the classes it finds written out in full in my files. If I built the class name from pieces, like `` `text-${color}-400` ``, Tailwind would never see `text-blue-400`, and the colour would not work.

**Hover.** The card has the class `group`. A class that starts with `group-hover:` changes when I hover over the whole card, not only over that one element. That's how hovering anywhere on the card colours the icon and shows the soft glow.

**`class:list`.** Astro's `class:list` joins the classes in a list and skips the ones that are `false`. I use it for classes that depend on the data, like the blue background only the `featured` card gets:

```astro
<section
  class:list={[
    'group relative h-full ... sm:p-9',
    skill.featured && 'bg-linear-to-br from-accent-soft via-surface to-surface',
  ]}
>
```

**The groups.** How the groups are laid out depends on the card's size:

```js
const columns =
  { 1: '', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' }[skill.groups.length] ?? '';

const groupsClass =
  skill.size === 'full' ? `mt-8 grid gap-8 ${columns}` : skill.size === 'half' ? 'mt-7 space-y-6' : 'mt-6 space-y-6';
```

- On a **full** card, the groups sit side by side in columns, one column per group. `columns` is another lookup: it picks the right number of columns from how many groups the card has. My Fullstack card has 4 groups, so it gets `lg:grid-cols-4`.
- On **half** and **third** cards, the groups stack on top of each other (`space-y-6`), because there isn't room for columns.
- `columns` only has entries for 1 to 4 groups. With 5 groups, `?? ''` gives no columns at all, and the groups would stack in one long column. So a card should have at most 4 groups.

**The tool bubbles.** Each tool becomes a rounded bubble, with one `<li>` per tool:

```astro
<ul class:list={['flex flex-wrap gap-2', group.title && 'mt-3']}>
  {group.tools.map((tool) => (
    <li class="rounded-full bg-white px-3.5 py-1.5 ... dark:bg-white/10 dark:ring-white/10">{tool}</li>
  ))}
  {group.more && (
    <li class="rounded-full border border-dashed border-black/15 px-3.5 py-1.5 ... dark:border-white/20">and more</li>
  )}
</ul>
```

- `flex flex-wrap` puts the bubbles in a row and moves them to the next line when they don't fit.
- If the group has `more: true`, the list ends with a dashed "and more" bubble.
- The `dark:` classes are used in dark mode, the `dark` I set up with `data-theme` in my Tailwind step. A white bubble would be too bright on my dark page, so it becomes a see-through white (`bg-white/10`).

**Decoration.** The glow, the big number and the icon have `aria-hidden="true"`. They are only decoration, so screen readers skip them and read only the title, the tool count and the tools.

**Links to one card.** Each card's `<section>` has `id={skill.id}` and the class `scroll-mt-20`:

- `id` lets me link to one card, like `/skills#fullstack`. The browser scrolls straight to it.
- My header is sticky, so it would cover the top of the card. `scroll-mt-20` stops the scroll a little higher, so the card lands just below the header.

### Step 3: The Skills page

`src/pages/skills.astro` uses my `Base` layout, so it gets the header and footer. It also gives the layout a `description`, the optional prop from my layout step:

```astro
<Base title="Skills" description="The tools I work with, grouped by what I use them for.">
```

So the browser tab says "Skills | Jirrum Space", and search engines show this sentence under the link to my page.

At the top, next to the title, the page shows two numbers:

```astro
<dl data-reveal style="--reveal-delay: 80ms" class="flex gap-10">
  <div class="flex flex-col-reverse">
    <dt class="mt-1 text-sm text-muted">Areas</dt>
    <dd class="text-5xl font-semibold tracking-tight text-ink">{skills.length}</dd>
  </div>
  <div class="flex flex-col-reverse">
    <dt class="mt-1 text-sm text-muted">Tools</dt>
    <dd class="text-5xl font-semibold tracking-tight text-ink">{totalTools}</dd>
  </div>
</dl>
```

- `{skills.length}` is how many skills are in my list, and `{totalTools}` is the count from step 1.
- `<dl>` is a list of names and values: `<dt>` is the name ("Tools") and `<dd>` is the value (67).
- In the code the name comes first, so screen readers read "Tools, 67". `flex-col-reverse` flips them on the screen, so the big number shows above its name.
- `--reveal-delay: 80ms` makes the numbers fade in just after the title.

Below that, it makes one card for each skill:

```astro
<div class="mt-14 grid gap-4 lg:grid-cols-12 lg:gap-5">
  {skills.map((skill, i) => (
    <SkillCard skill={skill} delay={delays[i]} />
  ))}
</div>
```

`delays` gives each card in a row a small delay, so the cards fade in one after another from left to right, instead of all at once:

```js
const width = { full: 12, half: 6, third: 4 };
let used = 0;
const delays = skills.map((skill) => {
  if (used + width[skill.size] > 12) used = 0;
  const delay = (used / width[skill.size]) * (skill.size === 'half' ? 60 : 80);
  used += width[skill.size];
  return delay;
});
```

- `width` is how many of the 12 columns each size takes.
- `used` counts how many columns are already taken in the current row.
- If the next card doesn't fit (`used + width > 12`), it starts a new row, so `used` goes back to 0.
- `used / width` is the card's place in its row: `0` for the first card, `1` for the second, `2` for the third.
- That place times 80 milliseconds (60 for half cards) is the delay.

With my cards it works out like this:

| Card                 | Size  | `used` before | Delay  |
| -------------------- | ----- | ------------- | ------ |
| Fullstack Engineer   | full  | 0             | 0 ms   |
| AI Chatbot Developer | half  | 0 (new row)   | 0 ms   |
| Data Analytics       | half  | 6             | 60 ms  |
| Electronics & IoT    | full  | 0 (new row)   | 0 ms   |
| 3D Artist            | third | 0 (new row)   | 0 ms   |
| Graphics and Design  | third | 4             | 80 ms  |
| Video Editing        | third | 8             | 160 ms |

So in each row, the cards appear one after another from left to right.

### Step 4: Fade the cards in

The cards and the top of the page have `data-reveal`, so they fade in as they scroll into view. For this I made my first Alpine file, `src/alpine.js`, where I keep Alpine code I use on more than one page:

```js
export default (Alpine) => {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else if (entry.boundingClientRect.top > 0) {
          entry.target.classList.remove('is-visible');
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );
  document.documentElement.classList.add('js-reveal');
  document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
};
```

The file exports a function. Alpine calls it once when the page loads, before it starts. In order, this is what happens:

1. It creates an `IntersectionObserver`. This is a browser feature that tells me when an element comes into view or leaves it. It's lighter than checking every element on every scroll.
2. It adds the class `js-reveal` to the `<html>` element. This turns on the CSS below, which hides the cards.
3. It finds every element with `data-reveal` and asks the observer to watch it.
4. When I scroll and a card comes into view, the observer adds the class `is-visible`, and the CSS fades the card in.
5. When a card leaves through the bottom of the screen (`top > 0` means the card's top is below the top of the screen), it loses `is-visible`, so it fades in again on the next scroll down. Cards that leave through the top stay visible.

The two settings:

- `threshold: 0.12` means 12% of the card must be on screen before it counts as "in view".
- `rootMargin: '0px 0px -6% 0px'` moves the bottom edge of the screen up by 6% for the observer. So a card fades in a little after it appears, not right at the edge.

To make Alpine run this file, I added `entrypoint` to the integration in `astro.config.mjs`:

```js
integrations: [alpinejs({ entrypoint: '/src/alpine' }), icon()],
```

The fade itself is CSS, at the end of `src/styles/global.css`:

```css
@media (prefers-reduced-motion: no-preference) {
  .js-reveal [data-reveal] {
    transition:
      opacity 0.8s cubic-bezier(0.22, 0.7, 0.2, 1),
      transform 0.8s cubic-bezier(0.22, 0.7, 0.2, 1);
    transition-delay: var(--reveal-delay, 0ms);
  }

  .js-reveal [data-reveal]:not(.is-visible) {
    opacity: 0;
    transform: translateY(18px);
  }
}
```

- A card that isn't visible yet is see-through (`opacity: 0`) and 18px lower. When it gets `is-visible`, it slides up and appears.
- `--reveal-delay` is the delay from step 3. Each card sets it with ``style={`--reveal-delay: ${delay}ms`}``.
- These rules only work after my script adds `js-reveal` to the page. If the JavaScript fails, nothing stays hidden.
- `prefers-reduced-motion: no-preference` turns the fade off for visitors who have turned off animations on their computer.

## How I checked

I ran `npm run build` and it built with no errors. Then I ran `npm run dev` and clicked "Skills" in the menu:

- The page shows ten cards, and the numbers at the top show my areas and tools.
- When I hover over a card, its icon takes its colour and a soft glow shows.
- When I scroll down, the cards fade in one after another.

The top of the page, with the numbers and the Fullstack card:

![The top of the Skills page, with 10 areas, 67 tools and the Fullstack card](images/skills-top.png)

Further down, with the mouse on the Electronics & IoT card. Its icon turned amber and the soft glow shows:

![The rest of the Skills cards, with the Electronics & IoT card hovered](images/skills-hover.png)

## How it all connects

### Building the page

When Astro builds my site, the data goes into the page, and the page makes one card for each skill:

```mermaid
flowchart TD
    data["src/data/skills.ts<br/>my skills list, toolCount, totalTools"]
    page["src/pages/skills.astro<br/>inside my Base layout, with the header and footer"]
    card["src/components/SkillCard.astro<br/>one card for each skill"]

    data -->|"skills, totalTools"| page
    page -->|"skill and delay"| card
```

The card also imports `toolCount` straight from `skills.ts`, to show how many tools each skill has.

### In the browser

When a visitor opens the page, Alpine and the CSS fade the cards in:

```mermaid
flowchart TD
    config["astro.config.mjs<br/>entrypoint: /src/alpine"]
    alpine["src/alpine.js<br/>adds is-visible when a card comes into view"]
    css["src/styles/global.css<br/>fades in cards with is-visible"]

    config -->|"runs"| alpine
    alpine -->|"is-visible"| css
```
