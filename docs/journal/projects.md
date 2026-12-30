# Building the projects pages

## What I built

- **`/projects/`**: a list of everything I’ve built, one card per project.
- **`/projects/<name>/`**: one page per project, with a big picture, what it is, the tools I used and links.
- **The header menu** now reads from the same list, so a project only lives in one place.

![The projects list on a wide screen](images/projects-list.png)

## The pattern

Each project is one Markdown file in `src/content/projects/`. The top part (the **frontmatter**) holds the short facts, and the text below it is the story that shows on the project’s page.

```
src/content/projects/
  social-media-prototype.md
  oee-charge-system.md
  edica-drone.md
```

The file name becomes the page address: `edica-drone.md` is `/projects/edica-drone/`.

First I made the folders and files I need for the projects:

```bash
mkdir -p src/content/projects
mkdir -p src/pages/projects
touch src/lib/projects.ts
touch src/pages/projects/index.astro
touch "src/pages/projects/[project].astro"
touch src/content/projects/social-media-prototype.md
touch src/content/projects/oee-charge-system.md
touch src/content/projects/edica-drone.md
```

- `src/content/projects/` holds the projects, one Markdown file each.
- `src/pages/projects/` holds the list page and the page for each project.
- The pictures go in `src/assets/images/projects/`, which I already made for the header.

`src/content.config.ts` and `src/data/nav.ts` already exist, so I only added to them.

## Step 1: The projects collection

In `src/content.config.ts` I added a third collection next to `lessons` and `courses`:

```ts
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      type: z.string(),
      summary: z.string(),
      image: image(),
      order: z.number().int().positive(),
      year: z.number().int().optional(),
      tools: z.array(z.string()).default([]),
      links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    }),
});

export const collections = { lessons, courses, projects };
```

- `schema: ({ image }) => ...` is a function this time, not a plain object. Astro gives it an `image()` helper.
- `image()` means the frontmatter holds a path to a picture. Astro checks the file exists and turns it into the same kind of value I get when I `import` a picture, so `<Image />` can make it smaller.
- `order` sets the order on the list page and in the header menu.
- `.optional()` on `year` means I can leave it out. The page then shows no year.
- `tools` and `links` use `.default([])`. If I leave them out, they become an empty list, so the page never has to check whether they exist, only whether the list is empty.

**Links are optional.** A project with no code online or no demo simply has no `links` line, and its page shows no buttons. The same goes for `tools`.

## Step 2: One file per project

This is `src/content/projects/social-media-prototype.md`:

```md
---
name: Social Media Prototype
type: Web app
summary: A social media platform I built from scratch.
image: ../../assets/images/projects/social-media-prototype.jpg
order: 1
year: 2025
---

## What it is

...
```

- `image` is a path from the Markdown file to the picture, so it starts with `../../` to go up out of `src/content/projects/`.
- It has no `tools` or `links`, so its page shows neither.

When a project has them, they go in the frontmatter like this:

```yaml
tools: [HTML, SCSS, JavaScript]
links:
  - label: Live demo
    href: https://example.com
  - label: Code on GitHub
    href: https://github.com/Jirrum/my-project
```

- `tools: [...]` is a short way to write a list on one line.
- `links` is a list too. Each `-` starts one link, with the text on the button (`label`) and where it goes (`href`).

The Projects page is for things I built on my own. My courses have their own pages, so they don’t go here.

## Step 3: A small helper

`src/lib/projects.ts` gets the projects in order and makes their page address, so the list page, the project pages and the header all use the same code:

```ts
import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export const projectUrl = (id: string) => `/projects/${id}/`;
```

`sort((a, b) => a.data.order - b.data.order)` puts the smallest `order` first.

## Step 4: The list page

`src/pages/projects/index.astro` shows one card per project, in the same style as my course cards. The card shows the picture, the name, the type as a small pill, the summary and the year:

```astro
{project.data.year && <p class="mt-auto pt-4 text-xs text-muted">{project.data.year}</p>}
```

`&&` shows the year only if there is one. A project without a year has a card that ends after the summary.

## Step 5: One page per project

`src/pages/projects/[project].astro` makes a page for every project, the same way my course pages work:

```astro
export async function getStaticPaths() {
  const projects = await getProjects();
  return projects.map((project) => ({ params: { project: project.id }, props: { project } }));
}
```

The square brackets in `[project].astro` mean the name comes from `params`. `getStaticPaths` gives one `project` per file, so Astro builds three pages.

The top of the page shows the type and year, the name, the summary, the tools and the links, then the text from the Markdown file with `<Content />`, then "More projects" with the others.

On a big screen the picture and the text sit side by side, so the name shows right away instead of below a tall picture:

```astro
<div class="mt-6 overflow-hidden bg-surface ring-1 ring-border lg:grid lg:grid-cols-2">
  <div class="aspect-16/10 overflow-hidden bg-black lg:aspect-4/3">
    <Image ... />
  </div>
  <div class="p-6 sm:p-8 lg:flex lg:flex-col lg:justify-center lg:p-10">...</div>
</div>
```

- `lg:grid lg:grid-cols-2` makes two equal columns from the `lg` size (1024px wide) and up. On smaller screens there's no grid, so the picture stays on top and the text below it.
- `aspect-16/10` is a wide frame on phones. `lg:aspect-4/3` makes it taller on a big screen, which crops less of my photos, since most of them are taller than they are wide.
- `lg:flex lg:flex-col lg:justify-center` puts the text in the middle of its column, from top to bottom.
- The page is `max-w-6xl` wide, the same as my other pages, so there's less empty space on the sides.

### The optional parts

```astro
const label = year ? `${type} · ${year}` : type;
```

`label` is the small blue line above the name. With a year it reads like **IoT · 2024**. Without one, the `?` and `:` pick only the type, like **IoT**, so there's never an empty year.

```astro
{tools.length > 0 && (
  <ul class="mt-6 flex flex-wrap gap-2" aria-label="Tools">
    ...
  </ul>
)}

{links.length > 0 && (
  <div class="mt-8 flex flex-wrap gap-3">
    {links.map((link, i) => (
      <a
        href={link.href}
        target={external(link.href) ? '_blank' : undefined}
        rel={external(link.href) ? 'noopener noreferrer' : undefined}
        class:list={[
          '...',
          i === 0
            ? 'bg-accent-fill text-white hover:bg-accent-fill/90'
            : 'border border-accent text-accent hover:bg-accent-soft',
        ]}
      >
        {link.label}
        <Icon name={external(link.href) ? 'heroicons:arrow-up-right-16-solid' : 'heroicons:arrow-right-16-solid'} ... />
      </a>
    ))}
  </div>
)}
```

- `tools.length > 0 &&` and `links.length > 0 &&` hide the whole row when the list is empty.
- The **first link is the main button** (filled). The others have a border only, so it’s clear which one to click first.
- `external(link.href)` checks whether the link starts with `http`, meaning another website. Those open in a new tab (`target="_blank"`) with an arrow pointing up and out. Links inside my site, like `/courses/`, stay in the same tab and get a straight arrow.
- `rel="noopener noreferrer"` stops the new tab from reaching back into my page. It’s the safe default for `target="_blank"`.

The Social Media Prototype has no tools or links, so its page shows neither:

![The Social Media Prototype page, with no tools or links](images/projects-no-links.png)

## Step 6: The header and the other links

- In `src/data/nav.ts` the menu link is now `{ href: '/projects/', label: 'Projects', menu: true }`.
- The header dropdown shows the first three projects from `getProjects()`, so adding a fourth won’t make it wider. Each card opens its own page, and "View all projects" opens `/projects/`. See [Setting up the header](header.md).
- "View projects" in the hero and "see my work" in the footer go to `/projects/` too.

![The header dropdown with three projects](images/projects-header-menu.png)

## Adding a new project

1. Put the picture in `src/assets/images/projects/`, in lowercase with dashes.
2. Make a new `.md` file in `src/content/projects/` with at least `name`, `type`, `summary`, `image` and `order`.
3. Add `year`, `tools` and `links` only if I have them.
4. Write the story below the frontmatter. I can add more pictures there with `![What the picture shows](../../assets/images/projects/my-picture.png)`, like the breadboard and case photos on the OEE Charge System page.

To change which three projects show in the header, I change their `order`.

## A mistake I hit

The drone’s summary has a colon in it: `My first drone design: a five-rotor 3D model.` Without quotes, the build stopped with a YAML error pointing at that line, because YAML reads `name: value` as a key and a value, and a second colon on the same line confuses it. Putting the text in quotes fixed it:

```yaml
summary: 'My first drone design: a five-rotor 3D model.'
```

## How I checked

- `npm run check` showed 0 errors, and `npm run build` built 16 pages, including `/projects/` and the three project pages.
- The header, hero and footer links all go to `/projects/`, and each header card opens its own project page.
- I checked the pages on a wide screen and on a phone. On a phone the cards stack in one column.

![The Social Media Prototype page on a phone](images/projects-mobile.png)
