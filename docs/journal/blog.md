# Building the blog

## What I built

- **`/blog/`**: my newest post as a big card on top, then a grid of the other posts, with buttons to filter them by topic.
- **`/blog/<name>/`**: one page per post, with the tags, date, reading time, title, summary, me as the author, a wide cover picture, the text, and a sidebar with "In this article" and "Keep reading".
- **The Blog link** in the header and footer now opens a real page instead of a "page not found".

![The blog list on a wide screen](images/blog-list.png)

## The pattern

It works like my Projects pages. Each post is one Markdown file in `src/content/blog/`. The frontmatter holds the short facts, and the text below it is the post.

```
src/content/blog/
  wakatime-rank-9-to-rank-1.md
  national-science-expo-team.md
  solo-research-three-hours.md
  dreaming-to-become-a-computer-scientist.md
```

The file name becomes the page address: `national-science-expo-team.md` is `/blog/national-science-expo-team/`.

First I made the folders and files I need for the blog:

```bash
mkdir -p src/content/blog
mkdir -p src/assets/images/blog
mkdir -p src/pages/blog
touch src/lib/blog.ts
touch src/components/PostCover.astro
touch src/pages/blog/index.astro
touch "src/pages/blog/[post].astro"
touch src/content/blog/national-science-expo-team.md
```

- `src/content/blog/` holds the posts, one Markdown file each.
- `src/assets/images/blog/` holds the cover pictures and the pictures inside posts.
- `src/pages/blog/` holds the list page and the page for each post.
- `"src/pages/blog/[post].astro"` has quotes because of the square brackets. Without them, some terminals read `[post]` as a pattern instead of a name.

`src/content.config.ts`, `src/data/nav.ts`, `src/plugins/lesson-markdown.mjs` and `src/styles/global.css` already exist, so I only added to them.

## Step 1: The blog collection

In `src/content.config.ts` I added a fourth collection:

```ts
const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { lessons, courses, projects, blog };
```

- `z.coerce.date()` turns the date I write, like `2025-11-13`, into a real date, so posts can be sorted from newest to oldest.
- `cover: image().optional()` means a post can have a cover picture or not. A post without one gets a colored cover instead (see Step 4).
- `coverAlt` describes the cover for people who can't see it.
- `draft` is `false` unless I write `draft: true`. A draft shows when I run the site on my computer, but not on the live site.

## Step 2: One file per post

This is the top of `src/content/blog/national-science-expo-team.md`:

```md
---
title: Leading the National Science Expo Team
summary: From nervous beginnings at my first Research Congress to leading my school’s team and building an offline AI chatbot for students.
date: 2025-11-13
tags: [Innovation, Research, AI, Education, Technology]
cover: ../../assets/images/blog/national-science-expo.jpg
coverAlt: Me and my research team holding certificates on stage at the 2023 Division Science and Technology Fair
---

I still remember the nerves I felt during my very first Research Congress...

## Leading the National Science Expo Team

...
```

- `summary` shows on the card and under the title on the post page.
- Every `##` heading becomes a link in "In this article".
- I can put pictures inside the text with `![What the picture shows](../../assets/images/blog/my-picture.jpg)`. Astro makes them smaller, the same as the cover.
- A table in Markdown gets the same style as the tables in my courses.

## Step 3: A small helper

`src/lib/blog.ts` gets the posts, makes their address, and formats the date and reading time, so both pages use the same code:

```ts
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export async function getPosts() {
  const posts = await getCollection('blog', (post) => import.meta.env.DEV || !post.data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const postUrl = (id: string) => `/blog/${id}/`;

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export function readingMinutes(post: Post) {
  const words = (post.body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export const author = { name: 'Jirrum', role: 'Lead System Engineer & AI Specialist' };
```

- `Post` is the type of one blog post, so the pages can say what kind of data they get.
- The second part of `getCollection` picks which posts to keep. `import.meta.env.DEV` is `true` only while I run `npm run dev`, so drafts show on my computer. On the live site, only posts that are not drafts are kept.
- `b.data.date.getTime() - a.data.date.getTime()` puts the newest post first.
- `formatDate` writes a date like `Nov 13, 2025`. `timeZone: 'UTC'` keeps the day right: without it, a date written as `2025-11-13` can show as Nov 12 in some time zones.
- `readingMinutes` counts the words and divides by 200, about how many words a person reads in a minute. `Math.max(1, ...)` makes sure a short post still says "1 min read", not "0".
- `author` is my name and role for the post page. They match my home page.

## Step 4: The cover, with or without a picture

`src/components/PostCover.astro` shows the cover picture. If a post has no cover, it shows a blue-to-pink gradient with a document icon instead, so every card still looks complete:

```astro
{cover ? (
  <Image src={cover} alt={alt} widths={widths} sizes={sizes} ... />
) : (
  <div
    class="relative flex h-full w-full items-center justify-center overflow-hidden bg-linear-to-br from-accent via-indigo-500 to-fuchsia-500"
    aria-hidden="true"
  >
    <span class="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-white/15" />
    <span class="absolute -bottom-12 -left-12 h-28 w-28 rounded-full bg-white/10" />
    <Icon name="heroicons:document-text" class="h-10 w-10 text-white" />
  </div>
)}
```

- `bg-linear-to-br from-accent via-indigo-500 to-fuchsia-500` is a gradient from the top left to the bottom right.
- The two `span`s are soft circles in the corners. `-top-10 -right-10` pushes the first one half outside the box, and `overflow-hidden` cuts off the part outside.
- `aria-hidden="true"` hides the gradient from screen readers, since it's only decoration.

## Step 5: The list page

`src/pages/blog/index.astro` has three parts. It starts by getting the posts and picking the newest one:

```ts
const posts = await getPosts();
const [latest] = posts;
```

`[latest] = posts` takes the first post in the list. `getPosts` already put the newest first, so that's the newest post. If there are no posts yet, the page shows "The first post is on its way. Check back soon." instead of an empty grid.

**The newest post** is a big card. On a big screen the picture is on the left and the text on the right, the same `lg:grid lg:grid-cols-2` as my project pages. A small "Latest" pill sits next to the date.

**The other posts** are cards in a grid: one column on a phone, two on a tablet, three on a big screen:

```astro
<ul class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
```

The cards have no border, only the slightly lighter `bg-surface` background.

**The topic buttons** come from the tags of all my posts:

```ts
const tags = [...new Set(posts.flatMap((post) => post.data.tags))].sort();
```

- `flatMap` puts every post's tags into one long list.
- `new Set(...)` removes the repeats, and `[...]` turns it back into a list.
- `.sort()` puts them in A to Z order.

So a new tag in a post gets its own button by itself. The buttons only show when there are at least two tags.

### Filtering with Alpine

Clicking a button shows only the posts with that tag. Alpine remembers which button is picked:

```astro
<section x-data="{ tag: 'All' }">
  <button x-on:click="tag = 'Research'" ...>Research</button>
```

- `x-data="{ tag: 'All' }"` starts with every post showing.
- `x-on:click` changes `tag` when I click a button.
- `x-bind:class` makes the picked button blue, and `x-bind:aria-pressed` tells screen readers which one is picked.

The big "Latest" card only shows when `tag` is `All`. Each card in the grid decides for itself:

```astro
<li
  x-show={`tag === 'All' ? ${post.id !== latest?.id} : ${JSON.stringify(post.data.tags)}.includes(tag)`}
  style={post.id === latest?.id ? 'display: none' : undefined}
>
```

- With **All**, every card shows except the newest post, because it's already the big card on top.
- With a topic, a card shows if its tags include that topic. The newest post shows in the grid too, since the big card is hidden.
- `style="display: none"` hides the newest post's grid card when the page first loads. `x-show` changes that style when its answer changes.

![Only the posts tagged Research](images/blog-filter.png)

## Step 6: One page per post

`src/pages/blog/[post].astro` makes a page for every post, the same way my project pages work:

```astro
export async function getStaticPaths() {
  const posts = await getPosts();
  return posts.map((post) => ({
    params: { post: post.id },
    props: { post, others: posts.filter((other) => other.id !== post.id).slice(0, 5) },
  }));
}
```

`others` is up to five other posts, for "Keep reading". `.slice(0, 5)` stops it from getting long when I have many posts.

If the post is a draft, a small blue line on top says "Draft: only you can see this while running the site locally", so I don't forget to publish it. Then the top of the page shows the tags as pills, the date and reading time, a big title, the summary, then my photo, name and role. Below it the cover is wide: `aspect-16/9` on a phone, and `lg:aspect-21/9` on a big screen so it doesn't push the text too far down.

![The top of a post](images/blog-post-top.png)

### The sidebar

On a big screen the text and the sidebar sit side by side:

```astro
<div class="mt-12 lg:grid lg:grid-cols-[minmax(0,42rem)_15rem] lg:justify-between lg:gap-12">
```

- The text column is at most `42rem` wide, about 70 letters per line, which is comfortable to read.
- The sidebar is `15rem` wide. `lg:justify-between` pushes it to the right edge.
- The sidebar has `sticky top-24`, so it stays on screen while I scroll.

**In this article** lists the `##` headings. `render(post)` gives them to me with their text and the `id` Astro adds to each one:

```ts
const { Content, headings } = await render(post);
const sections = headings.filter((heading) => heading.depth === 2);
```

`depth === 2` keeps only the `##` headings, not the smaller `###` ones.

**The highlight follows my scrolling.** The heading I'm reading turns blue with a blue line on its left. An `IntersectionObserver` watches the headings and tells Alpine which one reached the top part of the screen. I write the Alpine code as text in the frontmatter, then give it to the nav with `x-data={spy}`:

```ts
const first = sections[0]?.slug ?? '';
const spy = `{
  active: ${JSON.stringify(first)},
  init() {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && (this.active = entry.target.id)),
      { rootMargin: '0px 0px -70% 0px' },
    );
    document.querySelectorAll('.post-body > h2[id]').forEach((heading) => observer.observe(heading));
  },
}`;
```

- `first` is the `id` of the first `##` heading. `?? ''` gives an empty text if the post has no headings.
- `JSON.stringify(first)` puts quotes around it, so Alpine reads it as text, like `"where-it-started-rank-9"`.
- `active` starts as the first heading, so something is blue when the page opens.
- `init()` runs once when Alpine starts.
- `rootMargin: '0px 0px -70% 0px'` shrinks the area it watches to the top 30% of the screen, so a heading counts as "being read" when it reaches the top, not as soon as it peeks in at the bottom.
- Each link then uses `x-bind:class` to turn blue when its heading is `active`.

**Keep reading** lists the other posts and an "All posts" link. On a phone there's no room for a sidebar, so it's hidden (`hidden lg:block`) and "Keep reading" shows below the post instead (`lg:hidden`).

![The sidebar highlighting the section I'm reading](images/blog-post-sidebar.png)

## Step 7: Plain lists in posts

My courses turn a bullet list into a card with a blue tick in front of each item. That fits a lesson, but a blog post reads better with plain bullets. The plugin that makes the ticks now skips blog files:

```js
list(node, ctx) {
  if (ctx.fileURL?.pathname.includes('/content/blog/')) return;
  if (ctx.parent(node)?.type === 'root') ctx.replaceNode(node, lessonList(node));
},
```

- `ctx.fileURL` is the address of the Markdown file being read. If it's in `src/content/blog/`, the plugin leaves the list as it is.
- Lessons and project pages still get the ticks. See [The lesson boxes](courses/2-lesson-boxes.md).

The text sits inside `lesson-body post-body`. `lesson-body` gives it the same headings, paragraphs and tables as my lessons, and `post-body` adds the plain list style in `src/styles/global.css`:

```css
.post-body > ul,
.post-body > ol {
  @apply mt-4 space-y-2 pl-6 text-[17px] leading-8 text-ink/80;
}
.post-body > ul {
  @apply list-disc;
}
.post-body > ol {
  @apply list-decimal;
}
.post-body > :first-child {
  @apply mt-0;
}
.post-body li::marker {
  @apply text-muted;
}
```

- `list-disc` brings back the round bullets, which Tailwind removes by default. `pl-6` makes room for them.
- `li::marker` is the bullet itself. `text-muted` makes it gray, so the text stands out more than the dots.
- `> :first-child` removes the space above the first paragraph, since `mt-12` on the grid already leaves room below the cover.

## Adding a new post

1. Put the pictures in `src/assets/images/blog/`, in lowercase with dashes.
2. Make a new `.md` file in `src/content/blog/`. The file name becomes the address, so keep it short, like `my-first-robot.md`.
3. Add at least `title`, `summary` and `date`. Add `tags`, `cover` and `coverAlt` if I have them.
4. Write the post below the frontmatter. Use `##` for each section so it shows in "In this article".
5. To work on a post before it goes live, add `draft: true`. Remove it, or change it to `false`, to publish.

The newest `date` becomes the big "Latest" card, so I don't need to order the posts myself.

## A mistake I hit

The "In this article" highlight didn't show at all. The link had its gray color in two places:

```astro
<a
  x-bind:class="active === 'first-part' ? 'border-accent text-accent' : 'border-transparent text-muted ...'"
  class="... border-transparent text-muted ..."
>
```

When a heading was active, the link had both `text-muted` and `text-accent`. With two Tailwind classes for the same thing, the one that comes later in Tailwind's CSS file wins, not the one I added last, and here that was `text-muted`. So the link stayed gray. Taking `text-muted` and `border-transparent` out of `class` fixed it, because now only `x-bind:class` picks the color.

## How I checked

- `npm run check` showed 0 errors, and `npm run build` built the list page and one page per post.
- I clicked each topic button and checked that only the right posts showed, and that **All** brought the big card back.
- I scrolled through a post and checked that the highlight in "In this article" moved to each heading.
- I checked a draft: it showed with `npm run dev`, and it was missing from `npm run build`.
- I checked the pages on a wide screen and on a phone. On a phone the cards stack in one column and the sidebar moves below the post.

![The blog on a phone](images/blog-mobile.png)
