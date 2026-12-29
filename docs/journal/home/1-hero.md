# The hero

Step 1 of 4 in [Setting up the Home page](README.md).

## What I did

The **hero** is the first section of a home page: the big part at the top that says who I am. Mine has a short headline and my job, a short intro, two buttons, three numbers, a note about my courses, and my portrait.

![The hero on a wide screen, with the portrait on the right](../images/home-hero.png)

First I made the folder and file for this step:

```bash
mkdir -p src/assets/images/about
touch src/components/Hero.astro
```

Then I put my portrait in the new folder, as `src/assets/images/about/portrait.jpg`. `src/pages/index.astro` already exists, so I only changed it.

### The home page

`src/pages/index.astro` puts the sections in order. In this step it only has the hero:

```astro
---
import Base from '../layouts/Base.astro';
import Hero from '../components/Hero.astro';
---

<Base title="Home">
  <Hero />
</Base>
```

- `Base` gives the page my header and footer, like every other page.
- `title="Home"` makes the browser tab say "Home | Jirrum Space".
- Each later step imports its section and adds it under `<Hero />`.

### The top of the hero

`src/components/Hero.astro` starts by getting what it needs:

```astro
---
import { Image } from 'astro:assets';
import { Icon } from 'astro-icon/components';
import portrait from '../assets/images/about/portrait.jpg';
import { getCourses } from '../lib/lessons';

const courses = await getCourses();
const lessons = courses.reduce((sum, course) => sum + course.lessons.length, 0);

const stats = [
  ['7+', 'Years of work experience'],
  ['8', 'Companies worked with'],
  [String(lessons), 'Free lessons'],
];

const card =
  'bg-white/80 px-4 py-3 shadow-lg ring-1 ring-white/60 backdrop-blur-xl dark:bg-[#1d1d1f]/80 dark:ring-white/10';
---
```

- `Image` is Astro's image component. It makes the photo smaller when I build the site, so visitors download less.
- `Icon` shows my Heroicons, like on my other pages.
- `import portrait from '...jpg'` gives Astro the photo, with its width and height, so `Image` can work with it.
- `getCourses()` is my helper from the Courses section. It gives every course with its lessons.
- `lessons` adds up the lessons of every course. `reduce()` goes through the courses and keeps a running total, starting at `0`. Today that's 4 + 7 + 6 + 6 + 6 = **29**.
- `stats` is the list of the three numbers, each with its label. The third one is `lessons`, so it **counts itself**: when I add a lesson, the next build shows the new number, and I never update it by hand.
- `String(lessons)` turns the number into text, so all three values in `stats` are text.
- `card` keeps the long class list of the two small cards on the portrait in one place, because both use it.

### The section

```astro
<section id="introduction" class="scroll-mt-14">
  <div class="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-16 pb-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-20 lg:px-8 lg:pt-24 lg:pb-16">
    <div>the text, buttons, numbers and note</div>
    <figure>the portrait</figure>
  </div>
</section>
```

- `id="introduction"` lets a link jump to this section with `/#introduction`.
- `scroll-mt-14` leaves space at the top when a link jumps here, so my sticky header doesn't cover the heading.
- `max-w-6xl` and the `px-` classes give the hero the same width and side space as the header.
- `pt-` is the space on top and `pb-` the space at the bottom. The bottom is smaller, because the [logo band](2-platforms.md) under the hero has its own border to separate them.
- On wide screens, `lg:grid-cols-[minmax(0,1fr)_21rem]` makes two columns: the text takes the space that's left, and the portrait gets `21rem`. `minmax(0,1fr)` lets the text column get narrower than its longest word, so nothing pushes the page wider.
- On phones and tablets there's one column.

### The text and the buttons

```astro
<h1 class="text-4xl font-semibold tracking-tight text-balance text-ink sm:text-5xl dark:text-white">
  The guy who never stops learning.
</h1>
<p class="mt-2 text-xl font-medium text-muted sm:text-2xl">Lead System Engineer &amp; AI Specialist</p>
```

- The headline is the page's only `<h1>`, the main heading. It says what I'm about rather than my name, because my name is already in the header and on the photo. The next sections will use `<h2>`.
- `&amp;` is how HTML writes `&`, so the browser doesn't read it as the start of a special code.

After two short paragraphs, the two buttons:

```astro
<div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
  <a
    href="/courses/"
    class="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-ink/80 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:outline-none"
  >
    Explore the courses
  </a>
  <a
    href="/projects/"
    class="inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-hover focus-visible:underline focus-visible:outline-none"
  >
    View projects
    <Icon name="heroicons:arrow-up-right-16-solid" class="h-3.5 w-3.5" aria-hidden="true" />
  </a>
</div>
```

- **Explore the courses** is the main button, so it's solid and round. It goes to my course list.
- `bg-ink text-bg` swaps the page's two colours: the button gets the text colour as its background, and the page's background colour as its text. My "Get in touch" button uses the same pair. In my dark theme that's a light button with dark text.
- **View projects** is a plain blue link, so it's clear which one is the main button. It goes to my Projects page, `/projects/`.
- The arrow is `aria-hidden="true"`, so screen readers only read "View projects".
- `flex-wrap` lets the second button move to a new line if there isn't room.

### The numbers

```astro
<dl class="mt-10 grid max-w-2xl grid-cols-3 divide-x divide-border bg-surface ring-1 ring-border">
  {stats.map(([value, label]) => (
    <div class="flex flex-col-reverse justify-end px-4 py-5 text-center sm:px-6">
      <dt class="mt-1 text-xs text-muted">{label}</dt>
      <dd class="text-2xl font-semibold text-ink sm:text-3xl dark:text-white">{value}</dd>
    </div>
  ))}
</dl>
```

- `stats.map()` writes the markup once and uses it for all three numbers.
- `<dl>` is a description list: a label (`<dt>`) and its value (`<dd>`). In HTML, the label must come **first**.
- But I want the number on top. `flex flex-col-reverse` shows the two in the opposite order, so the number appears above the label while the HTML stays correct. Screen readers still read "Free lessons, 29".
- `justify-end` lines the three numbers up at the top. With `flex-col-reverse`, the column starts at the bottom, so without it a label that fits on one line pushed its number lower than the two-line labels next to it on phones.
- `divide-x divide-border` draws a thin line between the three parts.

### The note about my courses

```astro
<aside class="mt-8 flex max-w-2xl gap-3 bg-accent-soft p-4 text-sm leading-relaxed text-ink dark:text-white">
  <Icon name="heroicons:information-circle" class="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
  <p>
    <strong class="font-semibold">Want to learn something new?</strong> Explore my free{' '}
    <a href="/courses/" class="text-accent underline underline-offset-2 hover:text-accent-hover">
      courses
    </a>
    .
  </p>
</aside>
```

- `<aside>` is for content that sits next to the main text, like a tip.
- `{' '}` keeps the space between "free" and "courses". The link is on its own line, and Astro removes line breaks between tags when it builds the page, which would make "freecourses". It's the same fix I used in my footer.
- `shrink-0` stops the icon from getting squeezed when the text wraps.

### The portrait

```astro
<figure class="relative mx-auto w-full max-w-xs lg:max-w-sm">
  <div
    class="absolute -inset-5 -z-10 bg-linear-to-br from-accent-soft via-transparent to-accent-soft blur-2xl"
    aria-hidden="true"
  ></div>
  <Image
    src={portrait}
    alt="Portrait of Jirrum"
    width={672}
    loading="eager"
    fetchpriority="high"
    class="aspect-4/5 w-full object-cover shadow-2xl ring-1 ring-black/5 dark:ring-white/10"
  />
  <div class:list={['absolute top-10 left-3 lg:-left-8', card]}>
    <p class="text-lg leading-tight font-semibold text-ink dark:text-white">Started at 7</p>
    <p class="mt-0.5 text-[11px] font-medium text-muted">When I fell in love with tech</p>
  </div>
  <figcaption class:list={['absolute inset-x-4 bottom-4', card]}>
    <p class="text-sm font-semibold text-ink dark:text-white">Jerome Edica</p>
    <p class="text-xs text-muted">Metro Manila, Philippines</p>
  </figcaption>
</figure>
```

- On a phone the portrait comes after the text, because the grid has one column there and the `<figure>` is second in the code. That way the text isn't pushed down. `max-w-xs` keeps it smaller on phones, and `lg:max-w-sm` makes it bigger on wide screens.
- The first `<div>` is the soft blue glow behind the photo. `-inset-5` makes it a bit bigger than the photo, `-z-10` puts it behind, and `blur-2xl` blurs it. It's only decoration, so it's `aria-hidden="true"`.
- **The photo:**
  - `width={672}` makes Astro save the photo 672 pixels wide. It shows at about 336 pixels, so 672 stays sharp on screens with twice as many pixels.
  - `loading="eager"` and `fetchpriority="high"` tell the browser to load it right away, because it's at the top of the page. Images further down can wait.
  - `aspect-4/5 object-cover` crops it to 4 by 5, the shape of a portrait photo.
  - `alt` describes the photo for screen readers and for when it can't load.
- **The two small cards** sit on top of the photo with `absolute`:
  - "Started at 7" sits just inside the left edge on phones (`left-3`), and sticks out past it on wide screens (`lg:-left-8`). On a phone, sticking out would push it off the screen and let the page scroll sideways.
  - The `<figcaption>` with my name and where I'm based sits at the bottom. A `<figcaption>` is the caption of its `<figure>`, so screen readers know it belongs to the photo.
  - Both use `card` with `class:list`, which joins the shared classes with each card's own position.
  - `backdrop-blur-xl` blurs the photo behind them, and `bg-[#1d1d1f]/80` is a dark background at 80% in dark mode.

Like my other containers, the numbers, the note, the photo and the small cards have square corners. Only the button is round.

![The hero on a phone, with the portrait under the text](../images/home-hero-phone.png)

## How I checked

- `npm run check` gave 0 errors, 0 warnings and 0 hints.
- `npm run build` still makes 12 pages. The home page was already one of them.
- The built home page shows **29** next to "Free lessons", the same number as the lessons on `/courses/`.
- I looked at the page on a wide screen and on a phone. That found three problems, which I fixed:
  - The "Explore the courses" text was white on a white button. I switched the button to `bg-ink text-bg`.
  - The note said "thecourses". I added `{' '}`.
  - On phones, the number with a one-line label sat lower than the other two. I added `justify-end`.
- "Explore the courses" and the "courses" link open the course list. "View projects" opens the Projects page.
