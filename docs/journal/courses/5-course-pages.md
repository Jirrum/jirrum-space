# The course pages and the course list

Step 5 of 5 in [Setting up the Courses](README.md).

## What I did

Step 4 made the lessons. This last step makes the two pages that lead to them:

- **a page for each course**, like `/courses/chatbot/`, with the course's picture, its facts, an intro and its lessons.
- **the course list** at `/courses/`, with one card for each course.

First I made the folder and files for this step:

```bash
mkdir -p src/content/courses
touch src/components/CourseArt.astro
touch src/content/courses/chatbot.md
touch src/content/courses-home.md
touch "src/pages/courses/[course]/index.astro"
touch src/pages/courses/index.astro
```

`src/content.config.ts` already exists, so I only added a second collection to it. The course banner goes in its own folder, next to my other images:

```bash
mkdir -p src/assets/images/courses
```

I saved the Chat with Pixel banner there as `chat-with-pixel.png`, and imported it in `courses.ts` as the course's `image`, as shown in step 1.

### The course picture

The course cards and the top of each course page both show a picture. A course with a banner shows its banner. A course without one shows a soft colour fade with its icon in the middle. It's the same on both pages, so it's one component, `src/components/CourseArt.astro`:

```astro
---
import { Image } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { Icon } from 'astro-icon/components';

const palette = {
  sky: { art: 'from-sky-500/25 to-sky-500/5', icon: 'text-sky-500 dark:text-sky-400' },
  rose: { art: 'from-rose-500/25 to-rose-500/5', icon: 'text-rose-500 dark:text-rose-400' },
  violet: { art: 'from-violet-500/25 to-violet-500/5', icon: 'text-violet-500 dark:text-violet-400' },
  amber: { art: 'from-amber-500/25 to-amber-500/5', icon: 'text-amber-500 dark:text-amber-400' },
  emerald: { art: 'from-emerald-500/25 to-emerald-500/5', icon: 'text-emerald-500 dark:text-emerald-400' },
};

interface Props {
  course: { icon?: string; color: keyof typeof palette; image?: ImageMetadata };
  class?: string;
  iconClass?: string;
}

const { course, class: className, iconClass = 'h-14 w-14' } = Astro.props;
const colors = palette[course.color];
const image = course.image;
---

{image ? (
  <div class:list={['overflow-hidden bg-black', className]}>
    <Image
      src={image}
      alt=""
      widths={[640, 1280, 1600]}
      sizes="(min-width: 1024px) 810px, 100vw"
      class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
    />
  </div>
) : (
  <div class:list={['flex items-center justify-center bg-linear-to-br', colors.art, className]}>
    {course.icon && (
      <Icon
        name={course.icon}
        aria-hidden="true"
        class:list={['transition-transform duration-300 group-hover:scale-110', colors.icon, iconClass]}
      />
    )}
  </div>
)}
```

- `class` sets the picture's height, like `h-32` on a card. `class` is a reserved word in JavaScript, so I rename it to `className` when I take it out of the props.
- `iconClass` sets the icon's size. If a page doesn't give one, `= 'h-14 w-14'` is used.
- `course` only needs three things: a `color` from the palette, an optional `icon` and an optional `image`. `keyof typeof palette` means "one of the palette's names", so a colour that isn't in the palette is an error. Asking only for these three, instead of a whole course with its lessons, lets the "Coming next" card below use this component too.
- `palette` comes before `Props`, because `Props` uses its names.
- `course.image` is the course's banner, or `undefined` for a course without one. `ImageMetadata` is the type Astro gives an imported image.
- `image ? ( ... ) : ( ... )` picks one of the two pictures.

**With a banner:**

- `Image` is Astro's image component, the same one my Experience photos use. It turns my 1.2 MB PNG into small WebP files when the site is built.
- `widths={[640, 1280, 1600]}` makes three sizes, and `sizes` tells the browser how wide the picture is shown: about 810 pixels on wide screens, and the full width on phones. The browser downloads only the size it needs.
- `object-cover` fills the box and crops what doesn't fit. The banner is wider than a card's picture box, so a little of its top and bottom is cut. The text sits in the middle, so it always shows.
- `alt=""` marks the picture as decoration. The course title is right below it, so a screen reader would otherwise read "Chat with Pixel" twice.
- `overflow-hidden` keeps the picture inside its box when it grows with `group-hover:scale-105` on hover. `bg-black` fills the box while the picture loads, the same colour as the banner.

**Without a banner:**

- `palette` writes out every colour's classes in full, the same as my Skills cards, because Tailwind only makes the classes it finds written out. `course.color` comes from `courses.ts`.
- `bg-linear-to-br from-sky-500/25 to-sky-500/5` is a fade from the top left to the bottom right, from 25% to 5% of the colour.
- `dark:text-sky-400` makes the icon a little lighter in dark mode, so it stands out on the dark background.
- `group-hover:scale-110` makes the icon a little bigger when I hover over the card around it. The card has the class `group`.
- `course.icon &&` shows the icon only if the course has one. Without it, the picture is just the colour fade.
- The icon is `aria-hidden="true"`, because it's only decoration. The course title next to it already says what the course is.

### A course's intro

Some courses need a few words before their lessons, like what Pixel can do at the end. That text is long and has headings, so it's Markdown, in a **second collection**. In `src/content.config.ts`:

```ts
const courses = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/courses' }),
});

export const collections = { lessons, courses };
```

- `pattern: '*.md'` takes every Markdown file in `src/content/courses`. There's no `*/` in front like for the lessons, because these files aren't in folders.
- The file name is the course id: `chatbot.md` belongs to the `chatbot` course.
- It has **no schema**, because an intro is only text, with no front matter to check.
- `collections` now lists both, so Astro knows about both.

An intro is **optional**. Chat with Pixel has one, in `src/content/courses/chatbot.md`. It uses the same Markdown and boxes as the lessons, so I can write it the same way:

```text
New to Python and APIs? Good. You don’t need any experience, only curiosity. ...

## What Pixel can do at the end

- Chat with you until you type `/exit`
- ...

## How the lessons work

Each lesson adds one thing to Pixel, in its own folder, ...
```

To give another course an intro, I add a file with its id, like `src/content/courses/electronics.md`. No code changes.

### The course page

`src/pages/courses/[course]/index.astro` makes one page for each course. A file called `index.astro` inside the `[course]` folder is the page for the folder itself, so the address is `/courses/chatbot/`, next to the lessons at `/courses/chatbot/memory/`.

![The top of the Chat with Pixel course page, with its banner, facts and the Start course button](../images/courses-course-page.png)

```astro
---
import { getCollection, render } from 'astro:content';
import { Icon } from 'astro-icon/components';
import CourseLayout from '../../../layouts/CourseLayout.astro';
import CourseArt from '../../../components/CourseArt.astro';
import { getCourses, courseUrl, totalTime, type Course } from '../../../lib/lessons';

export async function getStaticPaths() {
  const courses = await getCourses();
  return courses.map((course) => ({ params: { course: course.id }, props: { course } }));
}

interface Props {
  course: Course;
}

const { course } = Astro.props;
const first = course.lessons[0];

const intro = (await getCollection('courses')).find((entry) => entry.id === course.id);
const Intro = intro ? (await render(intro)).Content : null;
---
```

- `getStaticPaths()` is like the lesson pages, but simpler: one page for each course, so a plain `.map()` is enough. `params` fills in `[course]` with the course's id.
- `first` is the first lesson, for the Start course button. `getCourses()` leaves out courses with no lessons, so there is always a first one.
- `intro` looks for the file whose id is this course's id. `.find()` gives `undefined` if there is none.
- `Intro` is the intro turned into HTML, or `null` if the course has no intro. `? :` picks between the two. It starts with a capital letter because I use it as a component, `<Intro />`, and Astro needs component names to start with a capital.

The page uses the same `CourseLayout` as the lessons:

```astro
<CourseLayout title={course.title} description={course.text} course={course} current="overview" currentLabel="Overview">
```

- `title={course.title}` is the browser tab's title, like "Chat with Pixel".
- `description={course.text}` is the course's one-line text from `courses.ts`. It goes into the page's `<meta name="description">`, for search engines.
- `current="overview"` highlights "Overview" in the sidebar, and `currentLabel="Overview"` shows "Lessons · Overview" in the phone dropdown, as I planned in step 3.

**The breadcrumb** is shorter than on a lesson:

```astro
<nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-2 pt-10 text-xs text-muted lg:pt-16">
  <a href="/courses/" class="transition-colors hover:text-ink">
    Courses
  </a>
  <Icon name="heroicons:chevron-right-16-solid" class="h-3 w-3" aria-hidden="true" />
  <span class="text-ink">{course.title}</span>
</nav>
```

It reads "Courses › Chat with Pixel". The course is the open page, so it's plain text, not a link. `lg:pt-16` gives it more space at the top on wide screens, where there's no dropdown bar above it.

**The course header** is one square box with the picture on top and the facts below:

```astro
<div class="mt-6 overflow-hidden bg-surface ring-1 ring-border">
  <CourseArt course={course} class="h-40 sm:h-48" iconClass="h-16 w-16 sm:h-20 sm:w-20" />
  <div class="p-6 sm:p-8">
    <p class="text-xs font-semibold tracking-wider text-accent uppercase">{course.topic}</p>
    <h1 class="mt-3 text-4xl font-semibold tracking-tight text-balance text-ink sm:text-5xl">{course.title}</h1>
    <p class="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{course.text}</p>
    <dl class="mt-6 grid max-w-md grid-cols-3 divide-x divide-border ring-1 ring-border">
      {[
        ['Lessons', course.lessons.length],
        ['Time', totalTime(course.lessons)],
        ['Level', course.level],
      ].map(([label, value]) => (
        <div class="px-4 py-3">
          <dt class="text-xs text-muted">{label}</dt>
          <dd class="mt-1 text-[15px] font-semibold text-ink">{value}</dd>
        </div>
      ))}
    </dl>
    <a
      href={courseUrl(first.id)}
      class="mt-8 inline-flex items-center gap-2 rounded-full bg-accent-fill px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-fill/90 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:outline-none"
    >
      Start course
      <Icon name="heroicons:arrow-right-16-solid" class="h-4 w-4" aria-hidden="true" />
    </a>
  </div>
</div>
```

- The picture is bigger here than on a card: `h-40`, and `h-48` from small screens up. A course without a banner also gets a bigger icon.
- `overflow-hidden` keeps the picture inside the box's edges.
- The `<dl>` is the same kind of list as the lesson's "Before you start" card, with three facts. `totalTime()` from step 3 adds up the lessons' minutes, like "2 hr 10 min". This is why `minutes` is a number in the schema. `ring-1 ring-border` draws a square border around the three facts, and `divide-x divide-border` draws a line between them, the same way as the numbers in the home page hero. `px-4 py-3` gives each fact room inside its cell.
- The Start course button goes to the first lesson. It's a solid, round button, the only solid one on the page, so it's clear what to click first. `focus-visible:ring-offset-2` leaves a small gap between the button and its focus ring.
- The arrow is a Heroicon, `arrow-right-16-solid`. It's `aria-hidden="true"`, so screen readers only read "Start course".

**The intro**, if the course has one:

```astro
{Intro && (
  <div class="lesson-body max-w-2xl">
    <Intro />
  </div>
)}
```

`Intro &&` shows it only when `Intro` isn't `null`. It's inside `lesson-body`, so it looks the same as a lesson.

**The lesson list**:

![The "What's inside" list of the Chat with Pixel course](../images/courses-course-lessons.png)

```astro
<h2 class="mt-14 text-2xl font-semibold tracking-tight text-ink">What’s inside</h2>
<p class="mt-2 text-[15px] leading-relaxed text-muted">Go in order: each lesson builds on the one before it.</p>
<ol class="mt-6 space-y-3">
  {course.lessons.map((lesson) => (
    <li>
      <a
        href={courseUrl(lesson.id)}
        class="group flex items-center gap-4 bg-surface p-5 ring-1 ring-border transition duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
      >
        <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent text-sm font-semibold text-accent">
          {lesson.data.order}
        </span>
        <span class="min-w-0 flex-1">
          <span class="block font-semibold text-ink group-hover:text-accent">{lesson.data.title}</span>
          <span class="mt-0.5 block text-sm leading-relaxed text-muted">{lesson.data.summary}</span>
        </span>
        <span class="hidden shrink-0 rounded-full border border-accent px-3 py-1 text-xs font-medium text-accent sm:block">
          {lesson.data.minutes} minutes
        </span>
      </a>
    </li>
  ))}
</ol>
```

- `<ol>` is an **ordered list**, because the lessons are meant to be done in order.
- Each lesson is one square card, with the same hover and focus ring as the previous and next cards in step 4.
- The number sits in an outlined circle, like the hollow dot on my timeline. `shrink-0` keeps it round when the summary is long.
- `min-w-0 flex-1` lets the title and summary take the space in the middle. Without `min-w-0`, a long word could push the card wider than the page.
- The minutes are in an outlined pill, like my other tags. `hidden sm:block` hides it on phones, where there isn't room for it.

### The course list

The course list also has a short intro, and a title and lead above the cards. I keep that text in a Markdown file too, `src/content/courses-home.md`, so the words are apart from the code:

```text
---
title: Learn to build real things.
lead: Step-by-step courses in software, electronics and more. Each one ends with a project you made yourself.
description: Step-by-step courses in software, AI, electronics and more, each ending with a project you made yourself. Start with Chat with Pixel, an AI chatbot in Python.
---

Pick any course that interests you. ...
```

It's only one file, so it isn't a collection. The page imports it directly.

![The course list, with the Chat with Pixel card and the Coming next card](../images/courses-list.png)

`src/pages/courses/index.astro`:

```astro
---
import Base from '../../layouts/Base.astro';
import CourseArt from '../../components/CourseArt.astro';
import { Content as Intro, frontmatter } from '../../content/courses-home.md';
import { getCourses, courseUrl, totalTime } from '../../lib/lessons';
import { upcoming, later } from '../../data/courses';

const courses = await getCourses();
---
```

- Importing a `.md` file gives two things: `Content`, the text as a component, and `frontmatter`, the fields at the top. `Content as Intro` renames it to `Intro`, so it reads better on the page.
- `getCourses()` gives the courses in the order of `courses.ts`, each with its lessons, so the cards can count them.
- This page uses `Base`, not `CourseLayout`, because it isn't inside one course, so there's no sidebar.

**The top of the page**:

```astro
<Base title="Courses" description={frontmatter.description}>
  <section class="mx-auto max-w-6xl px-4 pt-14 pb-24 sm:px-6 lg:px-8 lg:pt-20">
    <div class="max-w-3xl">
      <p class="text-xs font-semibold tracking-wider text-accent uppercase">Courses</p>
      <h1 class="mt-3 text-4xl font-semibold tracking-tight text-balance text-ink sm:text-5xl">{frontmatter.title}</h1>
      <p class="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{frontmatter.lead}</p>

      <div class="lesson-body">
        <Intro />
      </div>
    </div>
```

- `title="Courses"` is the browser tab's title, and `frontmatter.description` goes into the page's `<meta name="description">`.
- `frontmatter.title` is the big heading and `frontmatter.lead` the line under it. Both come from the top of `courses-home.md`, and `<Intro />` is its text.
- `max-w-6xl` and the `px-` classes give the page the same width and side space as my other pages. `max-w-3xl` keeps the text above the cards narrower, so its lines stay easy to read.

**The cards**:

```astro
<ul class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
  {courses.map((course, i) => (
    <li data-reveal style={`--reveal-delay: ${(i % 3) * 80}ms`}>
      <a
        href={courseUrl(course.id)}
        class="group flex h-full flex-col overflow-hidden bg-surface ring-1 ring-border transition duration-300 hover:-translate-y-0.5 hover:shadow-md hover:ring-ink/15 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
      >
        <CourseArt course={course} class="h-32" />
        <div class="flex flex-1 flex-col p-5">
          <p class="text-xs font-medium text-muted">{course.topic}</p>
          <h2 class="mt-1 text-lg leading-snug font-semibold tracking-tight text-ink group-hover:text-accent">
            {course.title}
          </h2>
          <p class="mt-2 text-sm leading-relaxed text-muted">{course.text}</p>
          <p class="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-4 text-xs text-muted">
            <span>{course.lessons.length} lessons</span>
            <span aria-hidden="true">·</span>
            <span>{totalTime(course.lessons)}</span>
            <span aria-hidden="true">·</span>
            <span>{course.level}</span>
          </p>
        </div>
      </a>
    </li>
  ))}
</ul>
```

- The grid has one column on phones, two from small screens, and three on wide screens.
- `data-reveal` makes each card fade in as it scrolls into view, with the reveal code from my Skills page.
- `(i % 3) * 80` is the delay. `%` gives what's left after dividing, so `i % 3` counts 0, 1, 2, then starts again at 0 on the next row. The cards in a row fade in 0, 80 and 160 milliseconds apart, from left to right.
- The whole card is one link to the course page. `h-full` makes every card in a row the same height.
- Each course title is an `<h2>`, the level right under the page's `<h1>`. Screen reader users can jump from heading to heading, so skipping a level would make the page look like it's missing a part. The classes set the size, so the tag doesn't change how it looks.
- `flex flex-col` stacks the card's parts, and `mt-auto` on the last line pushes the lesson count, time and level to the bottom. So that line is at the same height on every card, however long the text above is.
- `hover:ring-ink/15` makes the card's border a little stronger on hover, and `group-hover:text-accent` turns the title blue.
- The `·` dots are `aria-hidden="true"`, so screen readers don't read them out.

Each card only shows the course, not its lessons. The lessons are on the course page. So the list stays one screen of cards, however many lessons I add.

**The "Coming next" card.** My next course isn't built yet, but the list shows it, so visitors know what's coming. It's in a second list in `src/data/courses.ts`:

```ts
export const upcoming = [
  {
    id: 'documents',
    topic: 'Python and Gemini',
    color: 'sky',
    title: 'Chat with your documents',
    text: 'Build a bot that answers questions from your own PDFs and notes, and learn how AI finds the right page before it replies.',
  },
] as const;
```

- It has no lessons, level, image or icon yet, so its picture is only the sky-blue fade. `id` is the folder name the course will get, so when it's ready I move it into `courses` and add its lessons in `src/content/lessons/documents/`.
- It's a separate list, so `getCourses()` never sees it, and no page is made for it.

The cards come right after the real ones, inside the same `<ul>`:

```astro
{upcoming.map((course, i) => (
  <li data-reveal style={`--reveal-delay: ${((courses.length + i) % 3) * 80}ms`}>
    <div class="flex h-full flex-col overflow-hidden bg-surface ring-1 ring-border">
      <CourseArt course={course} class="h-32 opacity-60" />
      <div class="flex flex-1 flex-col p-5">
        <p class="text-xs font-medium text-muted">{course.topic}</p>
        <h2 class="mt-1 text-lg leading-snug font-semibold tracking-tight text-ink/70">{course.title}</h2>
        <p class="mt-2 text-sm leading-relaxed text-muted">{course.text}</p>
        <p class="mt-auto pt-4">
          <span class="inline-block rounded-full border border-accent px-3 py-1 text-xs font-medium text-accent">
            Coming next
          </span>
        </p>
      </div>
    </div>
  </li>
))}
```

- It's a `<div>`, not a link, because there's no page to open yet. It has no hover effect, so it doesn't look clickable.
- `opacity-60` dims the picture and `text-ink/70` the title, so it looks quieter than a course you can start.
- "Coming next" is an outlined pill, like my other tags, at the bottom where a real card has its lesson count.
- `(courses.length + i) % 3` continues the fade-in delays after the real cards, so the row still fades in from left to right.

**Later on the roadmap.** The courses after that are a plain list, not cards. Five more cards would make the page mostly courses that don't exist yet, while a short list shows the learning path without looking like empty boxes. The list is a third one in `src/data/courses.ts`:

```ts
export const later = [
  {
    title: 'AI agent with tools',
    text: 'A bot that can use tools, like a calculator or your files, to get things done.',
  },
  { title: 'Data with Python', text: 'Clean up a real dataset and turn it into charts.' },
  { title: 'Your first ML model', text: 'Train a model that predicts something, like prices or spam.' },
  { title: 'Neural networks with PyTorch', text: 'Build an image classifier and learn how deep learning works.' },
  { title: 'Ship it', text: 'Put a model or bot online, so other people can use it.' },
] as const;
```

It only needs a title and one line each. When a course moves up to "Coming next", I move it into `upcoming` and give it an id, a topic and a colour.

The list sits under the cards:

```astro
<div class="mt-14 max-w-3xl">
  <h2 class="text-2xl font-semibold tracking-tight text-ink">Later on the roadmap</h2>
  <p class="mt-2 text-[15px] leading-relaxed text-muted">
    After Chat with your documents, in this order. Plans can change as I build them.
  </p>
  <ol class="mt-6 divide-y divide-border ring-1 ring-border">
    {later.map((course) => (
      <li class="px-5 py-4">
        <p class="font-semibold text-ink">{course.title}</p>
        <p class="mt-0.5 text-sm leading-relaxed text-muted">{course.text}</p>
      </li>
    ))}
  </ol>
</div>
```

- `<ol>` because the order matters: it's the order I'll build them in. The list shows no numbers, because the cards above have none either.
- `ring-1 ring-border` draws one square border around the list, and `divide-y divide-border` draws a line between the courses, the same lines as the course facts.
- The list is outside `lesson-body`, so it uses its own classes, like the cards.
- "Plans can change" is there on purpose: the list is a plan, not a promise.

**At the end**, a short note in `lesson-body`, so the link has the lesson link style:

```astro
<div class="lesson-body max-w-3xl">
  <h2>More courses</h2>
  <p>
    New lessons get added over time. Is there a topic you’d like to see? <a href="/#contact">Send me a message</a>.
  </p>
</div>
```

- The `<h2>` and `<p>` have no classes of their own. The `.lesson-body > h2` and `.lesson-body > p` rules from step 2 style them, so the note looks like the text in a lesson.
- The cards are outside `lesson-body` on purpose, so its link style doesn't reach them.

## How I checked

- `npm run check` gave 0 errors, 0 warnings and 0 hints.
- `npm run build` now makes **12 pages**: the 10 from before, plus the course list and the course page. The build also made the banner's WebP files, from 7 to 24 KB each instead of the 1.2 MB PNG.
- `/courses/` shows the Chat with Pixel card with its banner and "7 lessons · 2 hr 10 min · Beginner". The card opens the course page.
- Next to it, the "Chat with your documents" card is dimmed, shows "Coming next", and isn't a link. The build still makes 12 pages, so no page was made for it.
- Under the cards, "Later on the roadmap" lists the five courses after it, in order.
- `/courses/chatbot/` shows the banner, the facts and the intro, with "What Pixel can do at the end" and "How the lessons work".
- In the built pages, `/courses/chatbot/` has the course's `text` as its description, and `/courses/` has the one from `courses-home.md`.
- "Overview" is highlighted in the sidebar on the course page, and Start course opens lesson 1.
- The links from step 4 that showed a 404 now work: "All courses", the breadcrumbs, "Course overview" and "Pick your next course".
- On a phone, the banner fills the card's width and its text stays readable.
- "Send me a message" goes to `/#contact`. That part of my home page isn't built yet, so for now the link opens the home page without scrolling anywhere.
