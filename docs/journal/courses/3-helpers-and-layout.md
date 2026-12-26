# The helpers and the layout

Step 3 of 5 in [Setting up the Courses](README.md).

## What I did

The lesson pages (step 4) and the course pages (step 5) both need the same things: the courses with their lessons in order, a list of one course's lessons, and a frame with that list on the left. This step makes them once, so no page repeats them.

First I made the folder and files for this step:

```bash
mkdir -p src/lib
touch src/lib/lessons.ts
touch src/components/LessonNav.astro
touch src/layouts/CourseLayout.astro
```

**What `src/lib` is.** `lib` is short for **library**: a folder of small functions that other files import and use. It's a common name in web projects, not a special Astro folder, so Astro doesn't treat it differently. It's only a place to keep code tidy.

Each folder in `src` has its own kind of file:

| Folder           | What goes in it                                     | Shows anything on the page? |
| ---------------- | --------------------------------------------------- | --------------------------- |
| `src/pages`      | Pages. Each file becomes an address.                | Yes                         |
| `src/layouts`    | Frames that wrap pages, like `Base.astro`           | Yes                         |
| `src/components` | Parts of a page, like `Header.astro`                | Yes                         |
| `src/data`       | Lists of facts, like `skills.ts` and `courses.ts`   | No                          |
| `src/lib`        | Functions that work things out, like `getCourses()` | No                          |

`data` stores information. `lib` uses it:

- `src/data/courses.ts` lists my courses.
- `src/lib/lessons.ts` matches each course with its lessons and adds up the time.

So to add a new course, I don't change any code. I just add the course to the list in `courses.ts` and make a folder for its lessons.

### The helpers

`src/lib/lessons.ts` starts with two types:

```ts
import { getCollection, type CollectionEntry } from 'astro:content';
import { courses } from '../data/courses';

export type Lesson = CollectionEntry<'lessons'>;
export type Course = Awaited<ReturnType<typeof getCourses>>[number];
```

- `CollectionEntry<'lessons'>` is the type Astro made from my schema in step 1: one lesson, with its `id`, its `data` (the front matter) and its text.
- `Course` is "one item of what `getCourses()` returns", worked out from the function itself. Read it from the inside out:
  - `typeof getCourses` is the function's type.
  - `ReturnType<...>` is what it returns: a promise of a list of courses, because it's `async`.
  - `Awaited<...>` is what's inside the promise once it's done: the list of courses.
  - `[number]` is one item of that list: one course, with its `lessons`.

  So I never write the type of a course by hand. If I add a field to the courses later, this type follows by itself.

- `type` in the import means `CollectionEntry` is only used as a type. It isn't real code, so it's left out of the site.

**Which course a lesson is in:**

```ts
const courseOf = (lesson: Lesson) => lesson.id.split('/')[0];
```

A lesson's id is its folder plus its file name, like `web/bring-it-to-life`. `split('/')` cuts it at the `/`, and `[0]` takes the first part: `web`.

**Joining courses and lessons:**

```ts
export async function getCourses() {
  const lessons = await getCollection('lessons');
  const ids: string[] = courses.map((course) => course.id);
  const stray = lessons.find((lesson) => !ids.includes(courseOf(lesson)));
  if (stray) throw new Error(`Lesson "${stray.id}" is in a folder that isn't a course. Use one of: ${ids.join(', ')}.`);

  return courses
    .map((course) => ({
      ...course,
      lessons: lessons.filter((lesson) => courseOf(lesson) === course.id).sort((a, b) => a.data.order - b.data.order),
    }))
    .filter((course) => course.lessons.length > 0);
}
```

- `getCollection('lessons')` gives every lesson. It's `async`, so I wait for it with `await`.
- `ids` is the list of course ids: `web`, `laravel`, `chatbot`, `electronics` and `data`. It's typed as `string[]` on purpose. `courses` is `as const`, so without it TypeScript would only let `includes()` check those five exact words, and the point here is to check any folder name.
- `stray` is the first lesson whose folder isn't one of them. If there is one, `throw new Error(...)` stops the build and names the lesson, the same way a broken rule does in step 1. This is the folder check that step 1 couldn't do: the schema only sees the front matter, not the folder.
- `.map()` makes a new list of courses, each with everything it had (`...course`) plus its own `lessons`.
- `.filter()` keeps only that course's lessons, and `.sort()` puts them in `order`: 1, 2, 3.
- The last `.filter()` leaves out courses with no lessons yet, so a new course doesn't show up empty.

This is the **only** place that joins courses and lessons. Every page asks `getCourses()`, so if the rule ever changes, I change it here once.

**Three small helpers:**

```ts
export const courseUrl = (id: string) => `/courses/${id}/`;

export const pad = (n: number) => String(n).padStart(2, '0');

export function totalTime(lessons: Lesson[]) {
  const minutes = lessons.reduce((sum, lesson) => sum + lesson.data.minutes, 0);
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return [h && `${h} hr`, m && `${m} min`].filter(Boolean).join(' ');
}
```

- `courseUrl()` makes an address from an id. A course id (`web`) gives `/courses/web/`, and a lesson id (`web/bring-it-to-life`) gives `/courses/web/bring-it-to-life/`. The ids already look like paths, so one function works for both.
- `pad()` turns `1` into `01`, for the numbers in the sidebar. `padStart(2, '0')` adds zeros in front until the text is 2 characters long.
- `totalTime()` adds up the minutes of a course's lessons:
  - `reduce()` goes through the lessons and keeps a running total, starting at `0`.
  - `Math.floor(minutes / 60)` is the whole hours, and `minutes % 60` is the minutes left over.
  - `[h && '2 hr', m && '15 min']` gives `false` for a part that is 0, `.filter(Boolean)` removes it, and `.join(' ')` puts the rest together. So 135 minutes is "2 hr 15 min", 120 is "2 hr" and 45 is "45 min".

This is why `minutes` is a number in the schema: it can be added up here.

### The lesson list

`src/components/LessonNav.astro` shows one course's lessons:

```astro
---
import { Icon } from 'astro-icon/components';
import { courseUrl, pad, type Course } from '../lib/lessons';

interface Props {
  course: Course;
  current: string;
}

const { course, current } = Astro.props;

const link =
  'block px-3 py-1.5 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none';
const on = 'bg-accent-soft font-medium text-accent';
const off = 'text-muted hover:text-ink';
---
```

- `course` is the course to list, and `current` is the page that's open: `'overview'` or a lesson's id.
- `focus-visible:ring-2 focus-visible:ring-accent` draws a blue ring around a link when I reach it with the Tab key, so keyboard users can see where they are. `focus-visible:outline-none` hides the browser's own outline, which the ring replaces.
- `link`, `on` and `off` keep the long class lists in one place. Every link gets `link`, and then `on` if it's the open page, or `off` if not. The links are square, like my Experience sidebar.

Only **one** course's lessons are listed, not every course. So the list stays short, however many courses I add.

The list itself:

```astro
<a href="/courses/" class="flex items-center gap-1.5 px-3 text-sm text-muted transition-colors hover:text-ink">
  <Icon name="heroicons:arrow-left-16-solid" class="h-4 w-4" aria-hidden="true" />
  All courses
</a>
<div>
  <p class="px-3 pb-1.5 text-[11px] font-semibold tracking-wider text-accent uppercase">{course.topic}</p>
  <p class="px-3 pb-3 text-sm leading-snug font-semibold text-ink">{course.title}</p>
  <ul class="space-y-0.5">
    <li>
      <a
        href={courseUrl(course.id)}
        aria-current={current === 'overview' ? 'page' : undefined}
        class:list={[link, current === 'overview' ? on : off]}
      >
        Overview
      </a>
    </li>
    {course.lessons.map((lesson) => (
      <li>
        <a
          href={courseUrl(lesson.id)}
          aria-current={current === lesson.id ? 'page' : undefined}
          class:list={[link, current === lesson.id ? on : off]}
        >
          <span class="mr-2 font-mono text-xs opacity-60">{pad(lesson.data.order)}</span>
          {lesson.data.title}
        </a>
      </li>
    ))}
  </ul>
</div>
```

- At the top: a link back to all courses, then the course's topic in small blue capitals and its title.
- The back arrow is a Heroicon, `arrow-left-16-solid`. `flex items-center gap-1.5` puts it beside the words, and `aria-hidden="true"` keeps screen readers to "All courses".
- "Overview" links to the course page, then each lesson follows with its number, like `01`, `02`.
- `aria-current="page"` tells screen readers which link is the open page. For the other links it's `undefined`, so Astro leaves the attribute out.
- The open page is known when the site is built, so the highlight is plain HTML. Unlike my Experience sidebar, it needs no JavaScript.

### The course layout

`src/layouts/CourseLayout.astro` is the frame around a course page or a lesson. It uses my `Base` layout, so the header and footer are there too:

```astro
---
import { Icon } from 'astro-icon/components';
import Base from './Base.astro';
import LessonNav from '../components/LessonNav.astro';
import type { Course } from '../lib/lessons';

interface Props {
  title: string;
  description?: string;
  course: Course;
  current: string;
  currentLabel: string;
}

const { title, description, course, current, currentLabel } = Astro.props;
---
```

- `title` and `description` are passed on to `Base`, for the browser tab and search engines.
- `course` and `current` are passed on to `LessonNav`.
- `currentLabel` is the text on the phone dropdown, like "Overview" or the lesson's title.

The same `LessonNav` shows **twice**: once as a sidebar on wide screens, and once in a dropdown on phones and tablets. The whole layout looks like this:

```astro
<Base title={title} description={description}>
  <div x-data="{ navOpen: false }" class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="... lg:hidden">the dropdown for phones and tablets</div>
    <div class="lg:grid ...">
      <aside class="hidden lg:block">the sidebar for wide screens</aside>
      <article>
        <slot />
      </article>
    </div>
  </div>
</Base>
```

Only one of the two shows at a time: `lg:hidden` hides the dropdown on wide screens, and `hidden lg:block` shows the sidebar only on wide screens.

**On wide screens**, the sidebar sits on the left, the same two columns as my Experience page:

```astro
<div class="lg:grid lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:gap-16">
  <aside class="hidden lg:block">
    <nav aria-label="Lessons" class="sticky top-18 max-h-[calc(100vh-6rem)] space-y-6 overflow-y-auto py-10 pr-2">
      <LessonNav course={course} current={current} />
    </nav>
  </aside>
  <article class="min-w-0 pb-24">
    <slot />
  </article>
</div>
```

- `sticky top-18` keeps the list in view while the lesson scrolls.
- `max-h-[calc(100vh-6rem)] overflow-y-auto` lets a long list scroll inside itself, so it never runs off the screen.
- `<slot />` is where the page's own content goes: the lesson, or the course overview.

**On phones and tablets**, the list hides in a dropdown under the header:

```astro
<div x-data="{ navOpen: false }" class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
  <div class="sticky top-11 z-30 -mx-4 border-b border-border bg-bg/90 px-4 backdrop-blur-md sm:-mx-6 sm:px-6 lg:hidden">
    <button
      type="button"
      x-on:click="navOpen = !navOpen"
      aria-controls="doc-nav-mobile"
      aria-expanded="false"
      x-bind:aria-expanded="navOpen.toString()"
      class="flex w-full items-center justify-between py-3 text-sm font-medium text-ink focus-visible:outline-none"
    >
      <span>
        <span class="text-muted">Lessons · </span>
        {currentLabel}
      </span>
      <Icon
        name="heroicons:chevron-down"
        class="h-4 w-4 text-muted transition-transform"
        x-bind:class="navOpen ? 'rotate-180' : ''"
        aria-hidden="true"
      />
    </button>
    <nav
      id="doc-nav-mobile"
      aria-label="Lessons"
      x-show="navOpen"
      x-cloak
      x-transition:enter="transition ease-out duration-150"
      x-transition:enter-start="-translate-y-1 opacity-0"
      x-transition:enter-end="translate-y-0 opacity-100"
      class="max-h-[60vh] space-y-5 overflow-y-auto pb-5"
    >
      <LessonNav course={course} current={current} />
    </nav>
  </div>
  ...
</div>
```

- `x-data="{ navOpen: false }"` is a small Alpine component that remembers if the dropdown is open. It starts closed.
- `sticky top-11` keeps the bar just under my header, which is `h-11` tall, while the page scrolls. `lg:hidden` hides it on wide screens, where the sidebar shows instead.
- `-mx-4` pulls the bar out to the edges of the screen, past the page's padding, and `px-4` puts the padding back inside it.
- `bg-bg/90 backdrop-blur-md` gives the bar the page's background colour at 90%, and blurs the text that scrolls under it, like my header.
- `z-30` keeps the bar on top of the lesson as it scrolls, but under my header, which is `z-50`.
- The button shows "Lessons · " and the open page, like "Lessons · Bring it to life".
- `x-on:click="navOpen = !navOpen"` opens and closes it. `!` flips `true` and `false`.
- `aria-expanded` tells screen readers if the list is open. It starts as `"false"` in the HTML, and Alpine keeps it up to date with `x-bind:aria-expanded`. `aria-controls` points to the list it opens, by its `id`.
- The chevron turns upside down (`rotate-180`) while the list is open.
- `x-show="navOpen"` shows the list only while it's open, and `x-cloak` hides it until Alpine has loaded, the same as my header menus. `x-transition` slides it down and fades it in.
- `max-h-[60vh] overflow-y-auto` keeps a long list to 60% of the screen height, scrolling inside.
- Both lists are in a `<nav aria-label="Lessons">`, so screen readers announce them as the "Lessons" navigation, separate from the header's menu.

**How a page will use it.** In step 4, a lesson page wraps its content like this:

```astro
<CourseLayout title={title} description={summary} course={course} current={lesson.id} currentLabel={title}>
  the lesson
</CourseLayout>
```

And in step 5, a course page passes `current="overview"` and `currentLabel="Overview"`, so "Overview" is the link that's highlighted.

## How I checked

I ran `npm run check`, with 0 errors, and `npm run build`. The build still makes 3 pages, because no page uses the layout until step 4.

The folder check in `getCourses()` only runs when a page asks for the courses, so I can't test it yet. I test it in step 4, when the lesson pages use it.
