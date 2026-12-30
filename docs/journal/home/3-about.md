# About

Step 3 of 4 in [Setting up the Home page](README.md).

## What I did

The About section tells visitors who I am in more detail than the hero. It's one big panel with five parts:

1. **Impact**: a headline and four cards about what drives me.
2. **Education highlights**: my school results, in three cards.
3. **Achievements & recognition**: my awards and my best grades.
4. **About me**: a photo, a short intro, the languages I speak and my background, and a playlist.
5. **By the numbers**: four numbers about my work.

![The About section on a wide screen](../images/home-about.png)

The header's **About** link goes to `/#about`, so it scrolls here.

I didn't repeat what the hero already says. My job title, my years of work and where I'm based are all in the hero, so they're not here.

First I made the files for this step:

```bash
touch src/data/about.ts
touch src/components/About.astro
```

Then I put a photo of me in the folder from Step 1, as `src/assets/images/about/campus.jpg`. It's a crop of a wider photo from my Experience page, so I'm big enough to see in a small frame.

### The data

`src/data/about.ts` keeps the words and numbers, so the component only has the layout:

```ts
export const focus = ['Full Stack', 'AI', 'Robotics', 'Aerospace'];
export const traits = ['Problem Solver', 'System Architect', 'Researcher', 'Mentor'];
export const languages = ['Tagalog', 'Ilocano', 'English', 'Korean'];

export const education = [
  { school: 'Junior High', title: 'Rank 1', points: ['Top of Class', 'Featured in School Poster'] },
  { school: 'SHS (STEM)', badge: 'With High Honors', points: [...] },
  { school: 'SHS (Academic High)', points: ['99% Work Immersion', ...] },
];

export const grades = [
  { subject: 'Entrepreneurship', percent: 94 },
  ...
];

export const organizations = ['SSS', 'PAG-IBIG', 'PhilHealth', 'Metrobank', 'PSBank', 'Toyota'];
export const competitions = [...];
export const researchDefended = 6;
```

- Each school in `education` has only what it needs. Only the first has a `title`, and only the second has a `badge`.
- `organizations` and `competitions` are real lists, not just numbers, so the numbers at the bottom count them.

### The numbers count themselves

At the top of `src/components/About.astro`:

```ts
import { totalTools } from '../data/skills';

const numbers = [
  [`${organizations.length}+`, 'Organizations supported'],
  [`${Math.floor(totalTools / 10) * 10}+`, 'Tools in my stack'],
  [`${competitions.length}`, 'Competitions entered'],
  [`${researchDefended}+`, 'Research papers defended'],
];
```

- `organizations.length` is how many names are in the list. When I add one, the number goes up by itself.
- `totalTools` comes from my Skills page. It counts every tool once, even if it's in two skills.
- `Math.floor(totalTools / 10) * 10` rounds down to the nearest ten. 64 tools would show as "60+". Rounding down keeps the "+" true.

### The panel

```astro
<section id="about" class="scroll-mt-14">
  <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
    <div data-reveal class="overflow-hidden bg-surface">
      ...
    </div>
  </div>
</section>
```

- The panel has no border and square corners, like every other container on my site. Only `bg-surface`, a slightly lighter background, shows where it is.
- Inside, thin lines (`border-t border-border`, `divide-x`) split the parts.
- `data-reveal` fades the panel in as I scroll to it, like my other sections.

### Impact

A headline with two words in gray, then four cards in a row (`grid-cols-2 sm:grid-cols-4`, so two by two on a phone):

```astro
<h2 class="...">
  An engineer dedicated to building <span class="text-muted">smarter</span> and{' '}
  <span class="text-muted">more adaptive</span> systems.
</h2>
```

- `{' '}` keeps the space after "and", the same fix as in my hero.
- **Multi-passionate**: my four focus areas as gray tags, with "Many passions, one belief: anything is possible."
- **Lifelong learner**: the one blue card, so the row has one strong colour.
- **Science fairs**: a photo of my desk behind the text. Two dark layers on top (`bg-black/55` and a gradient) keep the white text readable over the photo. The photo has `alt=""` because it's only a background.
- **Hall of Fame**: our research chosen as Research of the Year.

The cards use a "glass" look: a see-through white (`bg-white/50`, or `bg-white/10` in dark mode) with `backdrop-blur-xl`. I kept it in one `glass` constant, because five cards use it.

### Two columns that fit their space

Under Impact, the panel splits into two columns on a wide screen (`lg:grid-cols-2`). Each column has `@container`:

```astro
<div class="@container divide-y divide-border">
  ...
  <ul class="mt-5 grid grid-cols-1 gap-4 @sm:grid-cols-2">
```

- `@container` makes the column a **container**. Classes that start with `@sm:` then look at the width of the column, not the width of the screen.
- This matters because the column is half the screen on a wide screen, but the whole screen on a tablet. `@sm:grid-cols-2` gives two cards side by side whenever the column itself is wide enough.

### Education highlights

The first school, Junior High, is a tall black card. The other two are glass cards stacked next to it:

```astro
<li class="relative flex flex-col justify-between gap-10 overflow-hidden bg-[#05060a] p-6 text-white shadow-sm @sm:row-span-2">
  <Icon name="heroicons:academic-cap" class="h-7 w-7 text-accent" aria-hidden="true" />
  <div>...Junior High, Rank 1 and its points...</div>
</li>
```

- `@sm:row-span-2` makes the card two rows tall, so the two other cards fit next to it with no empty space.
- `flex flex-col justify-between` puts the cap at the top and the text at the bottom, so the tall card looks full.
- The card is black in both light and dark mode, so it stands out as the highlight.
- A blurred blue circle in its corner adds a soft glow. It's only decoration, so it's `aria-hidden="true"`.

The lists use small round dots instead of ticks:

```astro
<span class="mt-1.75 h-1.5 w-1.5 shrink-0 rounded-full bg-muted/40" aria-hidden="true"></span>
```

- `mt-1.75` moves the dot down so it lines up with the middle of the first line of text.
- `bg-muted/40` is a faded gray, so the dots mark each item without pulling the eye away from the words. In the black card it's `bg-white/30`.

### Achievements & recognition

Two lists side by side: my awards with the same gray dots, and my grades as bars:

```astro
<div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-border" aria-hidden="true">
  <div class="h-full rounded-full bg-accent" style={`width: ${grade.percent}%`}></div>
</div>
```

- The outer `div` is the gray track. The inner one is the blue part, as wide as the grade.
- The width uses `style` instead of a class, because Tailwind can't make a class for a number that only exists while the page builds.
- The bar is `aria-hidden="true"`, because the percentage is already written next to it.

### About me

My photo with a caption, a short intro and four blue pills, then my languages and background as outlined pills.

- The caption sits on a dark gradient (`from-black/85`), so the white text is readable over the bright lawn in the photo.
- There are two kinds of pills, and each has one job. **Blue** ones say something about me (Problem Solver, With High Honors). **Outlined** ones are plain facts (Tagalog, Half Filipino, the Impact tags).
- The pills and dots are round. Everything else is square.

### Now playing

My Spotify playlist. It doesn't load until a visitor presses play. Spotify sets cookies as soon as its player loads, so this way only people who want the music get them:

```astro
<div x-data="{ open: false }" class="mt-5 overflow-hidden rounded-xl">
  <div x-show="!open" class="relative flex h-88 flex-col items-center justify-center gap-5 ... bg-[#121212] ...">
    <Icon name="heroicons:musical-note" class="relative h-10 w-10 text-white/80" aria-hidden="true" />
    <div class="relative">
      <p class="text-lg font-semibold">My work playlist</p>
      <p class="mt-1 text-xs text-white/60">Spotify loads only when you press play.</p>
    </div>
    <button type="button" x-on:click="open = true" class="... rounded-full bg-[#1ed760] ... text-black ...">
      <Icon name="heroicons:play-solid" class="h-4 w-4" aria-hidden="true" />
      Play my playlist
    </button>
  </div>
  <template x-if="open">
    <iframe
      src={playlist}
      title="My Spotify playlist"
      width="100%"
      height="352"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      class="block border-0 scheme-normal"
    ></iframe>
  </template>
</div>
```

- First a placeholder card: a music icon, a title and a green **Play my playlist** button. `h-88` is 352 pixels, the same height as the player, so nothing jumps when it opens.
- `#121212` is the dark grey of Spotify's player, and `#1ed760` is Spotify's green, so the card looks like what replaces it.
- `x-data="{ open: false }"` starts with the player closed. The button sets `open` to `true`.
- `x-show="!open"` hides the card once it's open.
- `<template x-if="open">` is different from `x-show`. `x-show` only hides something that's already on the page. `x-if` doesn't put the `iframe` on the page at all until `open` is `true`. That's what keeps Spotify from loading early.
- An `iframe` shows another website inside my page. Spotify gives this code when I click **Share → Embed playlist**. `title` tells screen readers what's inside the frame.
- `rounded-xl` matches the round corners Spotify draws on its player. This is the only round container in the section, because the player is round inside and I can't change that.
- `scheme-normal` is explained in the mistakes below.

### By the numbers

The same `<dl>` pattern as the numbers in my hero, with the four `numbers` from the top of the file: number on top with `flex-col-reverse`, label underneath.

![The About section on a phone](../images/home-about-phone.png)

## Mistakes I hit

**The blue pills were hard to read in light mode.** They first used `text-accent` on `bg-accent-soft`. I checked the contrast, which is how different the text and background colours are. Small text needs at least 4.5 to be easy to read, and these were only 3.42 in light mode. I switched the text to `text-accent-hover`, the second blue in my theme. It's darker in light mode and lighter in dark mode, so it reads better in both: 4.64 and 5.69. My blog's tag pills and "Latest" pill had the same problem, so I changed them too.

**"Multi-passionate" spilled out of its card on my Android phone.** On a phone the first two Impact cards sit side by side, so each one is only about 160 pixels wide. At `text-2xl`, "passionate" alone was wider than that. On my Windows laptop it looked fine, because the browser's phone view uses a different font than a real Android phone. The cards now use smaller text and padding on phones, `text-xl sm:text-2xl` and `p-4 sm:p-5`, and go back to the bigger size from `sm` up. Always check on a real phone too.

**Lighthouse gave Best Practices only 77.** Lighthouse is the page test in Chrome DevTools. It found 2 third-party cookies and some warnings in the Issues panel, and all of them came from the Spotify player. "Third-party" means a cookie from another site, here `spotify.com`, set inside my page. At first the player had `loading="lazy"`, but that only waits until you scroll near it, and Lighthouse scrolls the whole page. Loading the player only after a click fixed it.

**A thin white line around the Spotify player's corners.** My site tells the browser it's in dark mode (the `color-scheme` setting), but Spotify's page doesn't. When the two don't match, the browser paints a white background behind the player instead of leaving it see-through, and that white shows at the round corners. `scheme-normal` sets the player's `color-scheme` back to normal, so the two match and the white is gone. Any player I embed, like YouTube, can have the same problem on a dark site.

## How I checked

- `npm run check` gave 0 errors, 0 warnings and 0 hints, and `npm run build` built the home page.
- The header's About link scrolls to this section.
- I checked the page in light and dark mode, on a wide screen and on a phone. On a phone every part stacks in one column.
- Before a click, the page has no Spotify cookies. After I press **Play my playlist**, the player loads and shows all five songs.
- With reduced motion turned on, the panel shows right away instead of fading in.
