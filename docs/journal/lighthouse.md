# Getting a perfect Lighthouse score

## What I did

Lighthouse is the page test in Chrome DevTools. It gives four scores out of 100: Performance, Accessibility, Best Practices and SEO. My site had 96 for Accessibility, and the report said:

> Background and foreground colors do not have a sufficient contrast ratio.

Contrast is how different the text colour is from the colour behind it, written as a ratio like 4.5:1. Small text needs at least **4.5:1** so people with weak eyesight can read it. Big text needs 3:1.

The two things Lighthouse flagged were white text on my blue: the **JS** square in the header, and the active **All** pill on my blog. White on my blue was only 3.16:1 in dark mode.

### Step 1: A darker blue for filled backgrounds

I didn't want to darken my main blue. It's used for links and labels on dark backgrounds, where a lighter blue reads better. So I added a second blue in `src/styles/global.css`, only for backgrounds with white text on top:

```css
--color-accent-fill: oklch(52% 0.19 254);
```

- It's only in the first `@theme` block, not in the dark one, so it's the same blue in both themes.
- White on it is 5.52:1.
- Tailwind turns it into the class `bg-accent-fill`.

Then I used it everywhere white text sits on blue:

- The square behind my logo in `Header.astro`: `fill-accent-fill`, with the white J on top.
- The active filter pill in `src/pages/blog/index.astro`: `'bg-accent-fill text-white'`.
- The **Lifelong learner** card in `About.astro`. Its small text went from `text-white/80` and `text-white/85` to `text-white/90`, because see-through white is less white. At 80% it was only 4.1:1.
- The **Start course** button and a project's main link. Their hover is `hover:bg-accent-fill/90`. My old hover, `bg-accent-hover`, turns lighter in dark mode, so white text on it would fail again.

### Step 2: Blue text on the pale blue box

Some blue text sits on `bg-accent-soft`, the pale blue box, like the "courses" link in my hero's tip box and the active lesson in my course menu. Blue on pale blue was too close. Those now use `text-accent-hover`, the stronger blue of the two.

### Step 3: Faded lesson numbers

The numbers in my lesson menu, like `01`, had `opacity-60` on top of `text-muted`. Grey that's 60% see-through is too faint, so I removed `opacity-60`. `text-muted` alone is light enough to look quieter than the lesson title.

### Light mode too

My site is always dark for now (`data-theme="dark"` in `Base.astro`), so Lighthouse only sees dark mode. I still checked light mode for when I add a theme switch. My blue on white was only 4.08:1, so I made the light blue a little darker:

```css
--color-accent: oklch(54% 0.196 254);
--color-accent-hover: oklch(47% 0.18 254);
```

## Good to know

**Lighthouse only tests the page you open.** My home page and blog page can both score 100 while another page still has a problem. I checked every main page with axe, the same accessibility checker Lighthouse uses inside.

**Change only the first number to fix contrast.** In `oklch(lightness chroma hue)`, the first number is lightness. Lowering it a few percent makes the blue darker and keeps it the same blue.

## How I checked

- `npm run check` gave 0 errors, 0 warnings and 0 hints, and `npm run build` built every page.
- axe found no contrast problems in dark mode on the home page, blog, a blog post, projects, a project page, courses, a course page, skills and experience, on a wide screen and on a phone.
