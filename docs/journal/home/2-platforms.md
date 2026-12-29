# The logo band

Step 2 of 6 in [Setting up the Home page](README.md).

## What I did

Right under the hero there's a thin band with the platforms and tools I build with: Google, Microsoft, Laravel, Python, Blender and more. On a wide screen the logos slide slowly to the left in one row, and they stop when I hover over them.

![The logo band on a wide screen](../images/home-platforms.png)

It also fills the space between the hero and the next section, which looked empty before.

First I made the files for this step:

```bash
touch src/data/platforms.ts
touch src/components/Platforms.astro
```

`src/pages/index.astro` and `src/styles/global.css` already exist, so I only added to them.

### The logos

`src/data/platforms.ts` keeps the list:

```ts
export type Platform = { name: string; path?: string; icon?: string };

export const platforms: Platform[] = [
  { name: 'Google', path: 'M12.48 10.92v3.28h7.84...' },
  { name: 'Microsoft', path: 'M0 0v11.408h11.408V0z...' },
  { name: 'Herd', icon: 'heroicons:server-stack' },
  ...
];
```

- `path` is the shape of the logo, written as an SVG path. Heroicons has no brand logos, so I copied the paths from [Simple Icons](https://simpleicons.org/), a free set of brand logos. I didn't install it: I only copied the paths I needed.
- `icon` is for a tool that has no logo there. Herd has none, so it gets a Heroicons server icon instead.
- SOLIDWORKS and Fusion 360 don't have their own logos in Simple Icons either, so they use the logos of the companies that make them: Dassault Systèmes and Autodesk.
- `path?` and `icon?` have a `?` because each platform has only one of the two.

To add a logo, I add one line to this list. The band picks it up by itself.

I only list tools that are on my Skills page, so every logo is something I really use.

### The animation

In `src/styles/global.css` I added the animation to my theme:

```css
@theme {
  --animate-marquee: marquee 50s linear infinite;

  @keyframes marquee {
    to {
      transform: translateX(-50%);
    }
  }
}
```

- `--animate-marquee` makes a new Tailwind class, `animate-marquee`, the same way `--color-accent` makes `text-accent`.
- `marquee 50s linear infinite` moves at the same speed the whole time (`linear`), takes 50 seconds for one round, and never stops (`infinite`).
- `translateX(-50%)` moves the row left by half of its own width. Why half is explained below.

### The band

`src/components/Platforms.astro`:

```astro
---
import { Icon } from 'astro-icon/components';
import { platforms } from '../data/platforms';

const copies = [false, true];
---

<section aria-labelledby="platforms-title" class="border-y border-border">
  <div class="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:gap-10 lg:px-8">
    <h2 id="platforms-title" class="shrink-0 text-sm font-semibold text-ink">
      Platforms I build with
    </h2>
    <div class="group overflow-hidden mask-x-from-90% mask-x-to-100% motion-reduce:mask-none">
      <div class="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none">
        {copies.map((copy) => (
          <ul
            class:list={[
              'flex shrink-0 items-center gap-x-10 pr-10 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:gap-y-4 motion-reduce:pr-0',
              copy && 'motion-reduce:hidden',
            ]}
            aria-hidden={copy ? 'true' : undefined}
          >
            {platforms.map((platform) => (
              <li class="flex items-center gap-2.5 text-sm font-semibold tracking-tight whitespace-nowrap text-muted">
                {platform.path ? (
                  <svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={platform.path} />
                  </svg>
                ) : (
                  <Icon name={platform.icon!} class="h-5 w-5" aria-hidden="true" />
                )}
                {platform.name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  </div>
</section>
```

**Why the list is there twice.** The row slides left forever. If there were only one list, the end of it would slide in and leave an empty gap before it starts again. So `copies` makes the list twice, side by side. The row moves left by exactly one list (`-50%`, half of the two), and at that moment the second list sits exactly where the first one started. The animation jumps back to the start, and because both lists look the same, nobody sees the jump.

- `pr-10` adds the same space after each list as between the logos (`gap-x-10`). Without it, the jump would be off by that space.
- `aria-hidden="true"` on the copy stops screen readers from reading every logo twice.
- `w-max` lets the row be as wide as all its logos, wider than the screen. `overflow-hidden` on the box around it hides what's outside.
- `mask-x-from-90% mask-x-to-100%` fades the logos out at the left and right edges, so they don't get cut off with a hard line.
- `group-hover:[animation-play-state:paused]` stops the row while the mouse is over it, so a visitor can read a name. `group` on the box and `group-hover:` on the row mean "when the box is hovered".
- `fill="currentColor"` gives the logo the same gray as its text (`text-muted`).
- `platform.icon!` has a `!` because TypeScript can't know that a platform without `path` always has `icon`. The `!` tells it I'm sure.
- `aria-labelledby="platforms-title"` names the section with its heading, so screen readers announce "Platforms I build with".
- On a wide screen the heading and the row sit side by side (`lg:flex-row`). On a phone the heading is on top.

**For people who turn off motion.** Some people set their computer to reduce motion, because moving things can make them feel sick. The `motion-reduce:` classes only work for them:

- `motion-reduce:animate-none` stops the slide.
- `motion-reduce:hidden` hides the copy, so each logo shows once.
- `motion-reduce:flex-wrap` and `motion-reduce:shrink` let the logos wrap into rows, so all of them fit on the screen.
- `motion-reduce:mask-none` removes the faded edges, since nothing moves behind them.

![The logo band with reduced motion: the logos wrap into rows](../images/home-platforms-still.png)

### The home page

`src/pages/index.astro` puts the band between the hero and the About section:

```astro
<Base title="Home">
  <Hero />
  <Platforms />
  <About />
</Base>
```

I also made the space under the hero smaller, from `lg:py-24` to `lg:pt-24 lg:pb-16`, because the band's own border now separates the two.

## A mistake I hit

With reduced motion on, the logos stayed in one long row and the last ones were cut off, even though I had added `motion-reduce:flex-wrap`. The list also has `shrink-0`, which says "never get narrower than your content". A list that can't get narrower never needs to wrap. Adding `motion-reduce:shrink` lets it get narrower, and then `flex-wrap` can do its job.

## How I checked

- `npm run check` gave 0 errors, and `npm run build` built the home page.
- On a wide screen the logos slide, fade at the edges and stop when I hover.
- On a phone the heading sits on top and the row slides under it.
- With reduced motion turned on in the browser, nothing moves and all the logos show in rows.
