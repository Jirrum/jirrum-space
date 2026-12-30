# Setting up the Experience page

## The pattern

This page uses the same pattern as my Skills page:

- **Data** in `src/data/experience.ts`: the summary and my years.
- **Markup** in two components: `TimelineOverview.astro` is the summary card at the top, and `TimelineItem.astro` is the card for one chapter of my timeline. The page shows one of these cards for each chapter, usually one per year.
- **A page** in `src/pages/experience.astro`: it joins them, with a sidebar that follows my scrolling.

New on this page: data with many optional parts, two components on one page, my first Alpine component, `scrollSpy`, and photos that open in a pop-up.

## What I did

First I made the files for this page:

```bash
touch src/data/experience.ts
touch src/components/TimelineOverview.astro
touch src/components/TimelineItem.astro
touch src/pages/experience.astro
```

`src/alpine.js` already exists from my Skills page, so the scroll spy goes into it.

### Step 1: The data

`src/data/experience.ts` starts with two types:

```ts
export type Item = {
  title: string;
  detail?: string;
  tags?: string[];
};

export type Entry = {
  id: string;
  label: string;
  year: string;
  age: number | [number, number];
  part?: string;
  edition?: string;
  items: Item[];
  scores?: { subject: string; percent: number }[];
  recognition?: { prefix: string; highlight: string }[];
  images?: { src: ImageMetadata; alt: string }[] | 'pending';
};
```

An **entry** is one chapter on my timeline, usually one year:

- `id`: the name the sidebar links to, like `y2016`.
- `label`: the text in the sidebar, like `2024 · Senior High`.
- `year`: the heading on the card, like `2024` or `2016 – 2021`.
- `age`: one number, like `20`, or two numbers for a range, like `[12, 17]`. `number | [number, number]` means "either a number or a pair of numbers".
- `part`: grey text after the age, like `Part II`, for a year with more than one chapter.
- `edition`: a blue line under the heading, like `Senior High Edition`.
- `items`: what happened that year. Each **item** has a `title`, and can have a `detail` and `tags`.
- `scores`: subjects with a percentage, shown as bars.
- `recognition`: awards, each in two parts: a `prefix` like "Awarded" and a `highlight` like "Best Speaker".
- `images`: a list of photos for the chapter, or `'pending'` when the photos aren't ready yet. The `[]` means a list, and the `|` means it can be either one. Step 6 explains it.

The fields with `?` are optional, so a simple year only needs `id`, `label`, `year`, `age` and `items`:

```ts
{
  id: 'y2016',
  label: '2016',
  year: '2016',
  age: 12,
  items: [
    { title: 'Best in Social Studies' },
    { title: 'Early Bird Award' },
    { title: 'Bug Bounty Hunter for Games' },
    { title: 'Class President', detail: 'Unanimous mandate' },
  ],
},
```

The file also has an `overview` for the summary card at the top:

```ts
export const overview = {
  birthYear: 2004,
  startYear: 2016,
  endYear: 2026,
  quote: 'Where failure collides with success, ...',
  quoteHighlight: 'chasing growth, not perfection',
  quoteEnd: ', and writing a story that is still unfolding.',
};
```

The quote is in three parts, so the middle part can be shown in a brighter colour.

### Step 2: The overview card

`src/components/TimelineOverview.astro` is the summary card at the top. It works out its numbers from the `overview`:

```js
const { birthYear, startYear, endYear } = overview;
const lastYear = Math.max(endYear, new Date().getFullYear());
const years = lastYear - startYear;
const spanLabel = years === 10 ? 'A decade' : `${years} years`;
```

- `const { birthYear, startYear, endYear } = overview;` takes these three values out of `overview`, so I can write `startYear` instead of `overview.startYear`.
- `lastYear` is the bigger of `endYear` and this year. So when a new year starts, the timeline grows by itself, even if I forget to update `endYear`.
- `years` is how long the timeline is, and `spanLabel` writes it as "A decade" when it's exactly 10 years.

**The top of the card** has the "Where passion meets discovery." heading, the years (`{startYear} – {lastYear}`) and `spanLabel` in a small blue outlined pill. Behind them are two blurred circles (`blur-3xl`), a blue one and a pink one, that give the card its soft glow. They have `pointer-events-none` and `aria-hidden="true"`, so they can't be clicked and screen readers skip them.

**The quote** uses a Heroicon, `heroicons:chat-bubble-bottom-center-text`, and shows the highlighted part in a brighter colour:

```astro
<blockquote class="mt-3 text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">
  {overview.quote} <span class="font-medium text-ink">{overview.quoteHighlight}</span>
  {overview.quoteEnd}
</blockquote>
```

**The three stats** (years on the timeline, chapters and age) use `<dl>`, `<dt>` and `<dd>` with `flex-col-reverse`, the same way as the numbers on my Skills page. `Chapters` is `{experience.length}`, how many entries my list has.

**The year table** lists every year with the age I turned in it. The rows are made in a loop:

```ts
const lastId = experience.at(-1)!.id;

const rows = [];
for (let year = startYear; year <= lastYear; year++) {
  const id = experience.some((e) => e.id === `y${year}`) ? `y${year}` : lastId;
  rows.push({ year, age: year - birthYear, id });
}
```

- The loop goes through every year from `startYear` to `lastYear`.
- Each row links to that year's card. `experience.some(...)` checks if a card with the id `y2016`, `y2017` and so on exists.
- If it doesn't, the row links to my last card instead (`lastId`). `.at(-1)` means the last item in the list, and `!` tells TypeScript that the list is never empty.

The table is also made for screen readers:

- `<caption class="sr-only">` describes the table. `sr-only` hides it on the screen, but screen readers still read it.
- `scope="col"` and `scope="row"` say which cells are headings for a column or a row.
- Each row has two links to the same card, the year and the age. The second has `tabindex="-1"`, so pressing Tab stops on each row only once.

The age of the current year is bold and bright, and the others are dimmer. `class:list` picks the classes:

```astro
<td class:list={['p-0', row.year === lastYear ? 'font-semibold text-ink' : 'text-ink/80']}>
```

The whole card is a `<section id="overview">`, so the sidebar's "Overview" link can jump to it.

### Step 3: The year card

`src/components/TimelineItem.astro` shows one entry. The page gives it the entry as a prop:

```js
interface Props {
  entry: Entry;
}
```

**The section.** The card is a `<section id={entry.id}>`, so the sidebar link `#y2016` jumps to the 2016 card:

```astro
<section id={entry.id} class="relative scroll-mt-28 lg:scroll-mt-19">
```

My header is `sticky`, so it stays on top of the page. `scroll-mt-28` leaves space above the card when a link jumps to it, so the header doesn't cover the year. The overview card has the same classes.

**The age.** `age` can be one number or a pair, so the card writes it in two ways:

```js
const ageText =
  typeof entry.age === 'number' ? `${entry.age} years old` : `${entry.age[0]} to ${entry.age[1]} years old`;
```

`typeof entry.age === 'number'` checks which kind it is. `20` becomes "20 years old", and `[12, 17]` becomes "12 to 17 years old".

The age shows in a blue outlined pill: `rounded-full border border-accent` with `text-accent`, and no background.

**The dot.** Each card has a hollow blue dot that sits exactly on the timeline line:

```astro
<span
  class="absolute top-8.5 -left-[calc(1.5rem+6.5px)] h-3 w-3 rounded-full border-2 border-accent bg-bg ring-4 ring-bg sm:top-10.5 sm:-left-[calc(2rem+6.5px)]"
  aria-hidden="true"
></span>
```

- The line is the left border of the list on the page (step 4), and the cards sit `1.5rem` to the right of it (`2rem` on bigger screens).
- `-left-[calc(1.5rem+6.5px)]` moves the dot back by that space, plus half the dot's width, so its middle lands on the line.
- `top-8.5` (34px) lines the dot up with the year. The card's padding is 24px and the heading line is 32px tall, so the middle of the year is 24 + 16 = 40px down. The dot is 12px tall, so its top goes 6px above that. On bigger screens the padding is 32px, so it's `sm:top-10.5` (42px).
- `border-2 border-accent` draws the blue circle, and `bg-bg` fills it with the page's background colour, so the dot looks hollow and the line doesn't show through it.
- `ring-4 ring-bg` draws a ring in the page's background colour around the dot, so the line looks like it stops at the dot.

Each dot sits in line with its year:

![Two year cards with their dots in line with the year headings](images/experience-dot-centered.png)

**The edition** shows under the heading, only when the entry has one:

```astro
{entry.edition && <p class="mt-2 text-sm font-medium text-accent">{entry.edition}</p>}
```

**The items** are a list. A `detail` is added after the title only when the item has one:

```astro
<span class="font-semibold text-ink">{item.title}</span>
{item.detail && <span class="text-muted">: {item.detail}</span>}
```

If the item has `tags`, they show under it as small blue outlined pills, one `<li>` per tag:

```astro
{item.tags && (
  <ul class="mt-2 flex flex-wrap gap-1.5">
    {item.tags.map((tag) => (
      <li class="rounded-full border border-accent px-2.5 py-0.5 text-xs font-medium text-accent">{tag}</li>
    ))}
  </ul>
)}
```

**The scores** only show when the entry has `scores`. Each one is a bar as wide as its percentage:

```astro
<div
  class="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-border"
  role="img"
  aria-label={`${score.subject}: ${score.percent}%`}
>
  <div class="h-full rounded-full bg-accent" style={`width: ${score.percent}%`}></div>
</div>
```

- `style={`width: ${score.percent}%`}` makes a 99% score fill 99% of the bar.
- A screen reader can't see a bar, so `role="img"` and `aria-label` make it read "Work Immersion: 99%".
- The scores are wrapped in `<>` and `</>`. This is a **fragment**: it groups the heading and the bars without adding an extra element to the page.

**The recognition** list comes after the scores, only when the entry has `recognition`:

```astro
{entry.recognition.map((award) => (
  <li class="flex items-start gap-3 text-[15px] leading-relaxed text-muted">
    <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true"></span>
    <span>
      {award.prefix} <span class="font-semibold text-ink">{award.highlight}</span>
    </span>
  </li>
))}
```

- The `prefix` is grey and the `highlight` is bright, so the award itself stands out: "Awarded **Best Speaker**".
- `{award.prefix}` and the `<span>` are on the same line, so the space between them stays. If they were on separate lines, Astro would remove the line break and the words would run together, the same problem I fixed in my footer with `{' '}`.

The card has `data-reveal`, so it fades in with the code from my Skills step.

### Step 4: The page

`src/pages/experience.astro` puts the sidebar and the timeline side by side on big screens:

```astro
<div x-data="scrollSpy" class="lg:grid lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:gap-16">
```

- `grid-cols-[13.5rem_minmax(0,1fr)]` makes two columns: the sidebar is `13.5rem` wide, and the timeline takes the rest.
- `x-data="scrollSpy"` turns this part of the page into my Alpine component from step 5.

This wireframe shows which file makes which part of the page on a wide screen:

![A wireframe of the Experience page, numbered to show which file makes each part](images/experience-layout.png)

On a small screen, the sidebar is hidden (`hidden lg:block`) and the timeline takes the full width:

![The Experience page on a small screen, with no sidebar](images/experience-mobile.png)

**The sidebar** has one link for each year, plus one for the overview:

```astro
<aside class="hidden lg:block">
  <nav aria-label="Timeline" class="sticky top-18 max-h-[calc(100vh-6rem)] overflow-y-auto py-10 pr-2">
    <ul class="space-y-0.5">
      {experience.map((e) => (
        <li>
          <a
            href={`#${e.id}`}
            x-on:click={`select('${e.id}')`}
            x-bind:class={`active === '${e.id}' ? 'bg-accent-soft font-medium text-accent-hover' : 'text-muted hover:text-ink'`}
            x-bind:aria-current={`active === '${e.id}' ? 'true' : null`}
            class="block px-3 py-1.5 text-sm transition-colors"
          >
            {e.label}
          </a>
        </li>
      ))}
    </ul>
  </nav>
</aside>
```

- `sticky top-18` keeps it in view while the timeline scrolls.
- `x-bind:class` changes the link's classes while the page is open. The active link is blue, the others are grey.
- `x-bind:aria-current` tells screen readers which link is the current one.
- `x-on:click` calls `select(...)` from `scrollSpy` when I click a link.

**The timeline** is the overview card, then one `TimelineItem` for each entry:

```astro
<article class="min-w-0 pb-24">
  <TimelineOverview />
  <div class="relative mt-12 ml-2 space-y-8 border-l border-border pl-6 sm:pl-8">
    {experience.map((e) => (
      <TimelineItem entry={e} />
    ))}
  </div>
</article>
```

`border-l` is the timeline line: it's the left border of the list. `pl-6` (`pl-8` on bigger screens) is the space between the line and the cards, the same `1.5rem` and `2rem` the dots use in step 3.

### Step 5: The scroll spy

`scrollSpy` highlights the sidebar link of the year I'm reading. I added it to `src/alpine.js`, above the fade-in code:

```js
Alpine.data('scrollSpy', () => ({
  active: '',
  pinned: null,
  sections: [],
  ...
}));
```

`Alpine.data()` registers a component once, by name, so any page can use it with `x-data="scrollSpy"`. It keeps three values:

- `active`: the id of the year I'm reading. The sidebar links compare their id with it.
- `sections`: every year's `<section>` on the page.
- `pinned`: a year I clicked in the sidebar.

When the page opens, `init()` finds every year's section inside the timeline, including the overview:

```js
this.sections = [...this.$el.querySelectorAll('article section[id]')];
```

`this.$el` is the element with `x-data="scrollSpy"`, so it only looks inside this part of the page. `[...]` turns the result into a normal list.

Then it runs `update()` every time I scroll:

```js
const update = () => {
  if (this.pinned) {
    this.active = this.pinned;
    return;
  }
  const line = window.innerHeight * 0.25;
  let current = this.sections[0]?.id ?? '';
  for (const section of this.sections) {
    if (section.getBoundingClientRect().top <= line) current = section.id;
  }
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (atBottom && this.sections.length) current = this.sections.at(-1).id;
  this.active = current;
};
```

1. `line` is a reading line, a quarter of the way down the screen.
2. The year I'm reading is the last section whose top has passed that line.
3. The last years are short, so their top may never reach the line. `atBottom` checks if I've scrolled to the very bottom of the page, and if so, the last year wins.
4. `{ passive: true }` on the scroll listener tells the browser this code never stops the scroll, so scrolling stays smooth.

The listeners at the end of `init()`:

```js
window.addEventListener('scroll', update, { passive: true });
['wheel', 'touchmove', 'keydown'].forEach((type) =>
  window.addEventListener(type, () => (this.pinned = null), { passive: true }),
);
update();
```

The last `update()` runs once straight away, so the right link is blue before I scroll.

**Clicking a link.** When I click a year in the sidebar, `select(id)` makes it the active one straight away and **pins** it:

```js
select(id) {
  this.pinned = id;
  this.active = id;
},
```

Without that, the highlight would jump through every year the page scrolls past on its way there. The pin stays until I scroll by hand: the wheel, a touch, or a key (`wheel`, `touchmove`, `keydown`) clears it.

### Step 6: Photos on the cards

A chapter can have one or more photos, like a certificate, shown as small thumbnails side by side under its items. Clicking one opens that photo big in a pop-up. The whole page shares **one** pop-up, which I explain at the end of this step.

**The files.** My photos go in their own folder:

```bash
mkdir -p src/assets/images/experience
```

Each file is named after its chapter, like `2016-2021.png`. A second photo for the same chapter gets a word after it, like `2023-lab.jpg`. Before adding a photo, I blur anything private on it. On my certificate I blurred the signatures and the CEO's full name, and kept the rest readable.

Photos in `src/assets` (not `public`) go through Astro, so it can resize and compress them.

**The data.** Each photo is imported at the top of `experience.ts`, and the chapter lists it:

```ts
import type { ImageMetadata } from 'astro';
import certificate2016 from '../assets/images/experience/2016-2021.png';
```

```ts
images: [{ src: certificate2016, alt: 'My certificate of work experience from 2016 to 2021' }],
```

A chapter with two photos lists both:

```ts
images: [
  { src: campus2025, alt: 'Me standing on a lawn between tall glass office buildings' },
  {
    src: dataScience2025,
    alt: 'My study desk at night, with a data science course on the monitor and a physics book',
  },
],
```

- Importing a photo gives an `ImageMetadata`: its path, width and height. That's why `src` has this type.
- `alt` describes the photo for screen readers.
- The square brackets make a list, even when there's only one photo, so every chapter works the same way.
- A chapter whose photo isn't ready has `images: 'pending'` instead.

**The card.** `TimelineItem.astro` imports two new things at the top:

```js
import { Image, getImage } from 'astro:assets';
import { Icon } from 'astro-icon/components';
```

Under them, I make the big version of each photo for the pop-up:

```js
const photos = Array.isArray(entry.images)
  ? await Promise.all(
      entry.images.map(async (image) => ({
        ...image,
        full: (await getImage({ src: image.src, width: Math.min(image.src.width, 1600) })).src,
      })),
    )
  : [];
```

- `Array.isArray` checks that `images` is a list, not `'pending'` or missing. Otherwise `photos` is an empty list.
- `getImage` asks Astro for a compressed copy of the photo and gives back its address, `.src`.
- `Math.min(image.src.width, 1600)` keeps a photo's own width, but never more than 1600 pixels. The pop-up is at most 90% of the screen, so a bigger file would only be slower to load.
- `...image` keeps `src` and `alt`, and `full` is added next to them.
- `Promise.all` waits until every photo is ready.

The photos go after the list of items and above the scores. The card checks which kind of `images` the chapter has:

```astro
{entry.images === 'pending' ? (
  <div class="mt-5 flex h-32 w-56 flex-col items-center justify-center gap-2 border border-dashed border-ink/15 bg-ink/3 px-4 text-center">
    <Icon name="heroicons:photo" class="h-6 w-6 text-muted" aria-hidden="true" />
    <p class="text-xs text-muted">Jirrum is preparing a photo for this chapter.</p>
  </div>
) : (
  photos.length > 0 && (
    <div class="mt-5 flex flex-wrap gap-3">
      {photos.map((image) => (
        <button ...>...</button>
      ))}
    </div>
  )
)}
```

- `condition ? A : B` means "if the condition is true, show A, otherwise B".
- `'pending'` shows a dashed box with a Heroicon and a short note, the same size as a photo (`h-32 w-56`).
- Otherwise, `photos.length > 0 &&` shows the photos only when the chapter has some. Chapters with no `images` show nothing.
- `photos.map((image) => ...)` makes one thumbnail for each photo in the list, and calls the current one `image`.
- `flex flex-wrap gap-3` puts the thumbnails side by side with a small gap. When there isn't room, the next one moves to a new line. On a wide window three fit in a row, and on a phone each one gets its own line.
  **The thumbnail** is a button, so I can click it to see the photo bigger:

```astro
<button
  type="button"
  data-photo={image.full}
  data-alt={image.alt}
  class="relative block cursor-zoom-in transition-opacity hover:opacity-80"
>
  <Image src={image.src} alt={image.alt} width={448} class="h-32 w-56 object-cover object-top ring-1 ring-border" />
  <span
    class="absolute right-2 bottom-2 flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 text-xs font-medium text-white"
    aria-hidden="true"
  >
    <Icon name="heroicons:magnifying-glass-plus" class="h-3.5 w-3.5" aria-hidden="true" />
    View
  </span>
  <span class="sr-only">Open the photo</span>
</button>
```

- `data-photo` holds the address of the big photo, and `data-alt` its description. The button doesn't open anything by itself. The pop-up reads these two values when it sees the click.
- `<Image />` comes from `astro:assets`. Astro resizes and compresses the photo when it builds the site, and the browser only loads it when I scroll near it.
- The thumbnail is a wide box, `h-32 w-56` (128 × 224px). `object-cover` fills the box without stretching the photo, and `object-top` keeps its top part. On my certificate that's the logo and the title, which are big enough to read even this small. The pop-up still shows the whole page.
- `width={448}` makes the file twice the width it shows on the page, so it stays sharp on high-resolution screens.
- The "View" label tells visitors the photo opens, also on phones, where there's no hover. It sits in the corner with `absolute right-2 bottom-2`, which works because the button is `relative`. Its dark background (`bg-black/70`) keeps the white text readable on a white photo.
- Screen readers skip "View" (`aria-hidden="true"`) and read "Open the photo" from the `sr-only` text instead, so they don't hear both.
- `cursor-zoom-in` shows a magnifying glass cursor on a computer.

**The pop-up** lives in its own file, `src/components/PhotoViewer.astro`, and `experience.astro` puts it once at the bottom of the page with `<PhotoViewer />`. It's a `<dialog>`, an HTML element made for pop-ups. The browser already handles the hard parts, like Escape and keyboard focus, so I don't write that code myself:

```astro
<dialog
  x-data="photoViewer"
  x-on:click="if ($event.target === $el) $el.close()"
  x-on:close="src = ''"
  class="m-auto bg-transparent p-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
>
  <template x-if="src">
    <img x-bind:src="src" x-bind:alt="alt" class="max-h-[90dvh] w-auto max-w-[90vw]" />
  </template>
  <button
    type="button"
    x-on:click="$root.close()"
    class="absolute top-3 right-3 rounded-full bg-black/60 p-1.5 text-white transition-colors hover:bg-black/80"
  >
    <Icon name="heroicons:x-mark" class="h-5 w-5" aria-hidden="true" />
    <span class="sr-only">Close the photo</span>
  </button>
</dialog>
```

- `x-on:click` closes it when I click the dark area around the photo. That area is the `<dialog>` itself (`$el`), so a click on the photo or the button doesn't close it.
- `x-on:close` empties `src` whenever the pop-up closes, by Escape, the ✕ or a click outside. Then `<template x-if="src">` removes the photo, so the next one never flashes the old photo first.
- `$root` is the `<dialog>`, so the ✕ button closes it.
- `backdrop:` styles the area behind the pop-up: dark (`bg-black/80`) and blurred.
- `max-h-[90dvh]` and `max-w-[90vw]` keep the photo inside the screen.
- `m-auto` centres the pop-up. Tailwind removes the browser's default margin, so I add it back.

**The logic** is `Alpine.data('photoViewer', ...)` in `src/alpine.js`:

```js
init() {
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-photo]');
    if (!button) return;
    this.src = button.dataset.photo;
    this.alt = button.dataset.alt;
    this.$root.showModal();
  });
},
```

- It listens to **every** click on the page, once. `closest('[data-photo]')` checks if the click was on a thumbnail, or inside one, like on its "View" label. Any other click is ignored.
- `dataset.photo` and `dataset.alt` read the button's `data-photo` and `data-alt`.
- `showModal()` opens the pop-up on top of the whole page. The browser closes it when I press Escape, keeps the keyboard focus inside it, and puts the focus back on the thumbnail when it closes.

**Why one pop-up.** At first, every thumbnail had its own `<div x-data>` with its own `<dialog>` and a second, big `<Image />` inside. With more than 60 photos, that was 60 Alpine components to start and over 1,600 elements on the page. Lighthouse on a phone gave the page about 71 for Performance, with a Total Blocking Time of 710 ms, because the browser was busy starting all of them. With one shared pop-up, the page has about 1,200 elements and only one photo component, and my local Lighthouse runs went from 85 to between 93 and 98.

## How I checked

I ran `npm run build` and `npm run check`, with no errors. Then I ran `npm run dev` and clicked "Experience" in the menu:

- The overview card shows my quote, the three stats and the year table.
- Every year is a card on the timeline line, with a blue dot.
- My 2024 Senior High card shows its edition, its scores and its recognition list, and my 2025 AI Roboticist item shows its tags as pills.
- On a wide window, the sidebar highlights the year I'm reading as I scroll, and clicking a year jumps to it.
- On a phone-sized window, the sidebar is hidden and the cards take the full width.
- My 2016 – 2021 card shows the top of my certificate with a "View" label, and the cards with `'pending'`, like 2017, show the dashed box.
- Clicking the certificate opens it big. The ✕ button, Escape and a click outside the photo all close it, and the focus goes back to the thumbnail.
- My 2023 card shows two photos side by side on a wide window and one under the other on a phone. Each "View" opens its own photo.
- My 2025 – 2026 card has six photos, so on a wide window they make two rows of three.
- The cards fade in as I scroll down.

The top of the page, with the sidebar on "Overview" and the overview card:

![The Experience page with the sidebar and the overview card](images/experience-overview.png)

Further down, while I read my 2024 Senior High chapter. The sidebar highlights it, and the card shows its edition, scores and recognition. The 2025 card below shows the tags as pills:

![The 2024 Senior High card and the 2025 card on the timeline](images/experience-timeline.png)

The photo on my 2016 – 2021 card, which the sidebar highlights, and the box on my 2017 card while its photo is being prepared:

![The 2016 – 2021 card with a certificate thumbnail and the 2017 card with the dashed box](images/experience-photos.png)

The certificate opened in the pop-up:

![The certificate shown big over the blurred page, with a close button](images/experience-photo-open.png)

My 2023 card with two photos side by side:

![The 2023 card with two photo thumbnails next to each other](images/experience-two-photos.png)

## How it all connects

### Building the page

```mermaid
flowchart TD
    photos["src/assets/images/experience: my photos"]
    data["experience.ts: overview and my years"]
    page["experience.astro: sidebar and timeline"]
    overview["TimelineOverview.astro: the summary card"]
    item["TimelineItem.astro: one card for each year"]

    photos -->|"import"| data
    data -->|"experience"| page
    page --> overview
    page -->|"entry"| item
```

`TimelineOverview.astro` also reads `overview` and `experience` straight from `experience.ts`.

### In the browser

```mermaid
flowchart TD
    alpine["alpine.js: scrollSpy"]
    sidebar["the sidebar: highlights the active year"]
    alpine -->|"active"| sidebar
```
