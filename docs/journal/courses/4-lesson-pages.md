# The lesson pages

Step 4 of 5 in [Setting up the Courses](README.md).

## What I did

Steps 1 to 3 made the lessons, the boxes, the helpers and the frame. This step puts them together: **one page for each lesson**, at an address like `/courses/web/bring-it-to-life/`.

First I made the folder and file for this step:

```bash
mkdir -p "src/pages/courses/[course]"
touch "src/pages/courses/[course]/[lesson].astro"
```

The quotes are needed because the shell treats `[` and `]` as special characters. `src/alpine.js` already exists, so I only added two components to it, inside the same function as `scrollSpy`.

![The top of a lesson page: the breadcrumb, the title, and the recipe card with one ingredient ticked](../images/courses-lesson-top.png)

### One file, many pages

A file in `src/pages` normally makes one page. A name in **square brackets** is different: it's a blank that Astro fills in. `[course]/[lesson].astro` means "a page for every course and lesson", and the two brackets make the two parts of the address:

| Part of the file | Filled in with     | Address                          |
| ---------------- | ------------------ | -------------------------------- |
| `[course]`       | `web`              | `/courses/web/`                  |
| `[lesson]`       | `bring-it-to-life` | `/courses/web/bring-it-to-life/` |

Astro has to know every page when it builds the site, so the file tells it the list with `getStaticPaths()`:

```astro
---
import { render } from 'astro:content';
import { Icon } from 'astro-icon/components';
import CourseLayout from '../../../layouts/CourseLayout.astro';
import { getCourses, courseUrl, type Course, type Lesson } from '../../../lib/lessons';

export async function getStaticPaths() {
  const courses = await getCourses();
  return courses.flatMap((course) =>
    course.lessons.map((lesson, i) => ({
      params: { course: course.id, lesson: lesson.id.split('/')[1] },
      props: { lesson, course, number: i + 1, previous: course.lessons[i - 1], next: course.lessons[i + 1] },
    })),
  );
}
```

- `getCourses()` is my helper from step 3. It gives the courses, each with its lessons in order. Because the page asks for it, the folder check runs here too.
- `course.lessons.map()` makes one page for each lesson of a course. `flatMap()` does that for every course and joins the results into one flat list, instead of a list of lists.
- `params` fills in the brackets. `course.id` is `web`, and `lesson.id.split('/')[1]` takes the second part of `web/bring-it-to-life`, which is `bring-it-to-life`.
- `props` is what the page gets to work with:
  - `lesson` and `course`: the lesson and the course it's in.
  - `number`: the lesson's place in the course. `i` starts at 0, so `i + 1` makes it start at 1. The lessons are already sorted by `order`, so this matches the numbers in the sidebar.
  - `previous` and `next`: the lessons before and after it. For the first lesson, `course.lessons[i - 1]` is `course.lessons[-1]`, which is `undefined`. The same goes for `next` on the last lesson. That's how the page knows it's at the start or the end.

### What the page works out

```astro
---
interface Props {
  lesson: Lesson;
  course: Course;
  number: number;
  previous?: Lesson;
  next?: Lesson;
}

const { lesson, course, number, previous, next } = Astro.props;
const { title, summary, serves, minutes, ingredients } = lesson.data;
const { Content } = await render(lesson);

const back = previous
  ? { href: courseUrl(previous.id), label: 'Previous lesson', title: previous.data.title }
  : { href: courseUrl(course.id), label: 'Course overview', title: course.title };
const forward = next
  ? { href: courseUrl(next.id), label: 'Next lesson', title: next.data.title }
  : { href: '/courses/', label: 'You finished this course', title: 'Pick your next course' };

const card =
  'group block bg-surface p-5 ring-1 ring-border transition duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none';
---
```

- `Props` lists what the page gets. The `?` on `previous` and `next` means they can be missing.
- `lesson.data` is the front matter. I take out the five fields this page shows.
- `render(lesson)` turns the lesson's Markdown into HTML, with my plugin from step 2. It gives back `Content`, a component I place on the page as `<Content />`.
- `back` and `forward` are the two links at the bottom. Each one picks between two choices with `? :`:
  - `back` goes to the previous lesson, or to the course page if this is the first lesson.
  - `forward` goes to the next lesson, or to the list of all courses if this is the last one.
- `card` keeps the long class list for those two links in one place.

### The top of the page

The page sits inside the `CourseLayout` from step 3:

```astro
<CourseLayout title={title} description={summary} course={course} current={lesson.id} currentLabel={title}>
```

`current={lesson.id}` is what highlights this lesson in the sidebar.

**The breadcrumb** shows where the page is:

```astro
<nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-2 pt-10 text-xs text-muted lg:pt-16">
  <a href="/courses/" class="transition-colors hover:text-ink">
    Courses
  </a>
  <Icon name="heroicons:chevron-right-16-solid" class="h-3 w-3" aria-hidden="true" />
  <a href={courseUrl(course.id)} class="transition-colors hover:text-ink">
    {course.title}
  </a>
  <Icon name="heroicons:chevron-right-16-solid" class="h-3 w-3" aria-hidden="true" />
  <span class="text-ink">Lesson {number}</span>
</nav>
```

- It reads "Courses › Start cooking › Lesson 3". The first two are links, and the last one is plain text because it's the page that's open.
- The `›` between the parts is a Heroicon, `chevron-right-16-solid`. `aria-hidden="true"` hides it from screen readers, so they only read the words.

**The heading** shows the course and the place in it, then the title and summary:

```astro
<p class="text-xs font-semibold tracking-wider text-accent uppercase">
  {course.title} · Lesson {number} of {course.lessons.length}
</p>
<h1 class="mt-3 text-4xl font-semibold tracking-tight text-balance text-ink sm:text-5xl">{title}</h1>
<p class="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{summary}</p>
```

`text-balance` spreads a long title evenly over its lines, so the last line isn't a single word.

### The recipe card

Every lesson starts with a recipe card: who it's for, how long it takes, the level, and what to have ready. It's square, like my other containers.

```astro
<div class="mt-8 max-w-2xl bg-surface p-6 ring-1 ring-border sm:p-8">
  <p class="text-xs font-semibold tracking-wider text-accent uppercase">Recipe card</p>
  <dl class="mt-5 grid grid-cols-3 gap-6">
    {[
      ['Serves', serves],
      ['Time', `${minutes} minutes`],
      ['Level', course.level],
    ].map(([label, value]) => (
      <div>
        <dt class="text-xs text-muted">{label}</dt>
        <dd class="mt-1 text-[15px] font-semibold text-ink">{value}</dd>
      </div>
    ))}
  </dl>
  ...
</div>
```

- `<dl>` is a **description list**: pairs of a name (`<dt>`) and its value (`<dd>`). It fits a card of labels and values.
- The three pairs are a small list that `.map()` turns into HTML, so the markup is written once. `serves` and `minutes` come from the lesson, and `level` comes from the course.
- `grid-cols-3` puts the three side by side, even on a phone.

### The ingredients checklist

Under the card's facts is the list of ingredients, the things to have ready before the lesson. Each one can be ticked, and the ticks stay after a reload.

![All three ingredients ticked, and the "All set. Let's cook!" message](../images/courses-lesson-all-set.png)

```astro
{ingredients.length > 0 && (
  <div x-data={`ingredients('${lesson.id}')`}>
    <div class="mt-7 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <p class="text-xs font-semibold tracking-wider text-muted uppercase">Ingredients</p>
      <p x-show="count === total" x-cloak class="text-xs font-medium text-accent">
        All set. Let’s cook!
      </p>
    </div>
    <ul class="mt-3 space-y-2.5">
      {ingredients.map((item) => (
        <li>
          <label class="group flex cursor-pointer items-start gap-3 text-[15px] leading-relaxed text-ink">
            <input type="checkbox" class="peer sr-only" />
            <span
              aria-hidden="true"
              class="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-transparent ring-1 ring-muted/60 transition ring-inset group-hover:ring-accent peer-checked:bg-accent peer-checked:text-white peer-checked:ring-accent peer-focus-visible:ring-2 peer-focus-visible:ring-accent"
            >
              <Icon name="heroicons:check-16-solid" class="h-2.5 w-2.5" />
            </span>
            <span class="transition peer-checked:text-muted peer-checked:line-through">{item}</span>
          </label>
        </li>
      ))}
    </ul>
  </div>
)}
```

- `ingredients.length > 0 &&` shows the list only if the lesson has ingredients. The schema gives `[]` when a lesson has none.
- ``x-data={`ingredients('${lesson.id}')`}`` starts my `ingredients` Alpine component and gives it the lesson's id, like `ingredients('web/bring-it-to-life')`. The id keeps each lesson's ticks apart.
- "All set. Let’s cook!" shows with `x-show` only when every box is ticked (`count === total`). `x-cloak` hides it until Alpine loads, so it doesn't flash on the screen at the start.
- Each ingredient is a real `<input type="checkbox">` inside a `<label>`, so clicking the text ticks the box, and the keyboard works too. The box itself is hidden with `sr-only`: screen readers still find it, but it's not drawn.
- What's drawn instead is the round `<span>`. It's `aria-hidden="true"`, because the real checkbox already tells screen readers if it's ticked.
- The tick inside it is the Heroicons `check-16-solid` icon, through the same `Icon` component as my other icons. The `16-solid` version is drawn for small sizes, so it stays sharp at `h-2.5`. It's filled with `currentColor`, so it takes the text colour. `text-transparent` hides it, and `peer-checked:text-white` shows it in white once the box is ticked. `mt-1` lines the circle up with the first line of text, and `shrink-0` stops a long ingredient from squeezing it.
- `group` on the label and `group-hover:ring-accent` on the circle turn its ring blue when I hover anywhere on the ingredient.
- `peer` marks the checkbox, and `peer-checked:` styles what comes after it when it's ticked: the circle fills in blue, and the text turns grey with a line through it. This is plain CSS, with no JavaScript.
- `peer-focus-visible:ring-2` draws a ring around the circle when I reach the box with the Tab key, because the real box is hidden.

**The component** is in `src/alpine.js`:

```js
Alpine.data('ingredients', (lesson) => ({
  total: 0,
  count: 0,

  init() {
    const key = `ingredients:${lesson}`;
    const boxes = [...this.$el.querySelectorAll('input[type="checkbox"]')];
    const name = (box) => box.closest('label').textContent.trim();
    this.total = boxes.length;

    let saved = [];
    try {
      saved = JSON.parse(localStorage.getItem(key)) ?? [];
    } catch {}
    boxes.forEach((box) => (box.checked = saved.includes(name(box))));
    this.count = boxes.filter((box) => box.checked).length;

    this.$el.addEventListener('change', () => {
      const ticked = boxes.filter((box) => box.checked);
      this.count = ticked.length;
      try {
        localStorage.setItem(key, JSON.stringify(ticked.map(name)));
      } catch {}
    });
  },
}));
```

- `total` is how many ingredients there are, and `count` is how many are ticked. The "All set" message above compares the two.
- `init()` runs once, when Alpine starts the component.
- `key` is the name the ticks are saved under, like `ingredients:web/bring-it-to-life`.
- `boxes` is every checkbox in the list. `querySelectorAll()` gives a special list, and `[...]` turns it into a normal one, so `filter()` works on it.
- `name()` gets an ingredient's text from its label. The ticks are saved **by name, not by place**, so if I add or reorder ingredients later, the old ticks still land on the right ones.
- `localStorage` is a small store in the browser that keeps text after the page closes. It only stores text, so `JSON.stringify()` turns the list of names into text and `JSON.parse()` turns it back.
  - `?? []` gives an empty list the first time, when nothing is saved yet.
  - `try { } catch {}` stops an error from breaking the page. Some browsers block `localStorage`, for example in private mode. Then the ticks just aren't saved.
- After loading, each box is ticked if its name is in the saved list.
- One `change` listener on the whole list (`this.$el`) catches a tick on any box. It updates `count` and saves the ticked names again.

### The lesson itself

```astro
<div class="lesson-body max-w-2xl">
  <Content />
</div>
```

`<Content />` is the lesson's Markdown as HTML, with the boxes and code boxes from step 2. The `lesson-body` class gives plain headings, paragraphs and links their style, from the rules I added to `global.css` in step 2. `max-w-2xl` keeps the lines short enough to read easily.

![A lesson's kitchen box, steps, code boxes and table, all square](../images/courses-lesson-boxes.png)

**The Copy button.** Step 2's plugin gave each code box `x-data="copyCode"` and a Copy button, except the `text` boxes for output. The component it needs is in `src/alpine.js`:

```js
Alpine.data('copyCode', () => ({
  copied: false,
  async copy() {
    await navigator.clipboard.writeText(this.$root.querySelector('code').textContent);
    this.copied = true;
    setTimeout(() => (this.copied = false), 1500);
  },
}));
```

- `this.$root` is the code box, and `querySelector('code')` finds the code inside it.
- `navigator.clipboard.writeText()` copies the text. It's `async`, so `await` waits until it's done.
- `copied` turns the button's text into "Copied!" (the plugin set it up with `x-text`), and `setTimeout()` turns it back to "Copy" after 1.5 seconds.
- The text sits in a `<span aria-live="polite">`, also from the plugin, so screen readers read out "Copied!" when it changes.

### Previous and next

At the bottom, two cards lead to the lessons before and after:

```astro
<div class="max-w-2xl">
  <nav aria-label="Lesson navigation" class="mt-14 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
    <a href={back.href} class={card}>
      <span class="flex items-center gap-1 text-xs font-medium text-muted">
        <Icon name="heroicons:arrow-left-16-solid" class="h-3.5 w-3.5" aria-hidden="true" />
        {back.label}
      </span>
      <span class="mt-1 block font-semibold text-ink group-hover:text-accent">{back.title}</span>
    </a>
    <a href={forward.href} class={`${card} text-right`}>
      <span class="flex items-center justify-end gap-1 text-xs font-medium text-muted">
        {forward.label}
        <Icon name="heroicons:arrow-right-16-solid" class="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <span class="mt-1 block font-semibold text-ink group-hover:text-accent">{forward.title}</span>
    </a>
  </nav>
</div>
```

- The cards use `back` and `forward` from the top of the file, so this markup doesn't need to know if it's the first or last lesson.
- The `<nav>` is outside `lesson-body` on purpose, so the lesson styles (like the blue link colour) don't change the cards.
- `sm:grid-cols-2` puts them side by side from small screens up. On phones they stack.
- `group` on the card and `group-hover:text-accent` on the title turn the title blue when I hover anywhere on the card. The card also lifts a little (`hover:-translate-y-0.5`) and gets a shadow (`hover:shadow-md`), over `duration-300`.
- `focus-visible:ring-2 focus-visible:ring-accent` draws a blue ring around a card when I reach it with the Tab key, the same as the sidebar links.
- `` `${card} text-right` `` adds `text-right` to the shared classes, so the "next" card lines up on the right.
- The arrows are Heroicons, `arrow-left-16-solid` and `arrow-right-16-solid`, not text in the labels. `flex items-center gap-1` keeps each one beside its label, and `justify-end` moves the "next" label to the right. The "next" arrow comes after the label, so it points the way the card goes.

![The end of a lesson, with the previous and next cards](../images/courses-lesson-bottom.png)

On phones, the lesson list from step 3 sits in the dropdown above the lesson:

![The lesson page on a phone, with the lesson list open](../images/courses-lesson-mobile.png)

## How I checked

- `npm run check` gave 0 errors, 0 warnings and 0 hints.
- `npm run build` now makes **32 pages**: the 3 from before, plus the 29 lessons.
- **The folder check from step 3.** I added a test lesson at `src/content/lessons/cooking/test.md`. `cooking` isn't a course, so the build stopped with:

  ```
  Lesson "cooking/test" is in a folder that isn't a course. Use one of: web, laravel, chatbot, electronics, data.
  ```

  Then I removed the test lesson.

- **The ingredients.** On `/courses/web/bring-it-to-life/`, I ticked one ingredient and reloaded the page. It was still ticked, and `localStorage` held `["Your my-adobo-site folder from lesson 2"]`. When I ticked all three, "All set. Let’s cook!" showed. Then I cleared `localStorage` again.
- **The boxes were rounded at first.** After I made the boxes square in step 2, the lesson pages still showed rounded corners. Astro had saved the lessons' HTML from before, so it didn't run my plugin again. Deleting the saved copies fixed it:

  ```bash
  rm -rf node_modules/.astro .astro/data-store.json
  ```

  I'll need this again whenever I change the plugin.

- **The Copy button** needs a real browser window, because the browser only lets a page use the clipboard while the page is in focus. So I test it by hand with `npm run dev`: click Copy, check that it says "Copied!" and goes back to "Copy", then paste the code somewhere.
- The first lesson's "Course overview" card, the breadcrumb's course link and the last lesson's "Pick your next course" card lead to pages that come in step 5. Until then they show a 404.
