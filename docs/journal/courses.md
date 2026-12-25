# Setting up the Courses

## The pattern

My Skills and Experience pages keep their data in TypeScript files. The courses are different: each lesson is long text with headings, code and boxes, so each lesson is its own **Markdown file**. Astro reads these files as a **content collection**: a folder of files that all follow the same rules.

The Courses section is built in five steps:

1. **The lessons and the rules**: the lesson files, the list of courses, and the rules every lesson must follow.
2. **The lesson boxes**: a Markdown plugin that turns the special parts of a lesson into styled boxes.
3. **The helpers and the layout**: one place that joins courses and lessons, and the sidebar around every lesson.
4. **The lesson pages**: one page for each lesson.
5. **The course pages and the course list**: one page for each course, and the list of all courses.

Visitors will see a list of courses at `/courses/`, a page for each course like `/courses/web/`, and the lessons like `/courses/web/bring-it-to-life/`.

## What I did

### Step 1: The lessons and the rules

**The lesson files.** The lessons live in `src/content/lessons/`, with one folder for each course:

```text
src/content/lessons/
├── web/            4 lessons
├── laravel/        7 lessons
├── chatbot/        6 lessons
├── electronics/    6 lessons
└── data/           6 lessons
```

That's 29 lessons in 5 courses. Each file name is lowercase with dashes, like `bring-it-to-life.md`, because it becomes part of the lesson's address later. **The folder decides the course**: `web/bring-it-to-life.md` belongs to the `web` course. No line inside the file says which course it's in, so a lesson can't sit in one course and claim another.

Each lesson starts with **front matter**: facts about the lesson between two `---` lines, written in a format called YAML. The lesson itself comes after it:

```md
---
title: Bring it to life
order: 3
summary: Make your page react to clicks with Alpine.js. This is the heat that makes the pot start to simmer.
serves: Anyone who finished lesson 2
minutes: 20
ingredients:
  - Your my-adobo-site folder from lesson 2
  - An internet connection (Alpine loads from the web in this lesson)
  - Your text editor and web browser
searchHint: Add clicks and toggles to a page with Alpine.js
keywords: alpine javascript interaction click button counter toggle x-data beginner
---

:::analogy
A pot of adobo sitting on the counter doesn't change. ...
:::

## Let's cook
```

- Every line in the front matter is `name: value`.
- `title` is the lesson's name: the big heading on its page and its entry in the sidebar.
- `summary` is one sentence about the lesson, shown under the title and in the course's list of lessons.
- `serves` says who the lesson is for, like "Anyone who finished lesson 2".
- `order` is the lesson's position inside its course: 1, 2, 3 and so on.
- `minutes` is a number, not "20 minutes". That way the course card can add up the times of all its lessons later.
- `ingredients` is a **list**: each line that starts with `- ` is one item.
- `searchHint` and `keywords` are for the site search, which comes later. They are optional, so a lesson can leave them out.
- If a value contains `: `, it must be in quotes. Otherwise YAML reads it as another name and value.

**The lesson body** is plain Markdown (`##` headings, lists, links) plus two special parts:

- **Boxes** start with `:::name` and end with `:::`. Every lesson has the first four, in this order. A few lessons also have a second `:::map` or a `:::note`:

  | Box                                     | What it is                                                                                                                                                        |
  | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `:::analogy`                            | The cooking comparison at the start                                                                                                                               |
  | `:::map[Alpine says \| In the kitchen]` | A two-column table: each line `x-text="garlic" \| Show what's in the pot` matches a piece of code with its kitchen meaning. The column names are in the brackets. |
  | `:::taste`                              | What you should see when it works, and what to check if it doesn't                                                                                                |
  | `:::own`                                | Ideas to make it your own                                                                                                                                         |
  | `:::note[Where does the memory live?]`  | An extra note with its own title, only in a few lessons                                                                                                           |

- **Code blocks** have a language and sometimes a file name after the three backticks, like ` ```html index.html `. The file name shows which file the code goes in.

Plain Markdown doesn't know these boxes or file names. Step 2 adds a plugin that turns them into styled boxes.

**The list of courses** is in `src/data/courses.ts`:

```ts
export const courses = [
  {
    id: 'web',
    topic: 'HTML, Tailwind and Alpine.js',
    level: 'Beginner',
    icon: 'heroicons:code-bracket',
    color: 'sky',
    title: 'Start cooking',
    text: 'Build your first web page, from a blank file to something that reacts.',
  },
  ...
] as const;
```

- `id` is the name of the course's folder, so `id: 'web'` goes with `src/content/lessons/web/`.
- `topic` and `level` are the plain words on the course card, `title` and `text` are its name and description, and `icon` and `color` make its picture.
- The courses show on the site in the order of this list. To make a course the first card, I move it to the top.
- These are my five courses, in order:

  | `id`          | Title                         | Topic                        | Colour  |
  | ------------- | ----------------------------- | ---------------------------- | ------- |
  | `web`         | Start cooking                 | HTML, Tailwind and Alpine.js | sky     |
  | `laravel`     | The kitchen behind the scenes | Laravel and PHP              | rose    |
  | `chatbot`     | Talk to your guests           | Python and Gemini            | violet  |
  | `electronics` | Cook with electricity         | Arduino                      | amber   |
  | `data`        | Count the groceries           | Google Sheets                | emerald |

- `as const` tells TypeScript that these values never change, so it knows each one exactly. For example, it knows `color` is exactly `'sky'`, not just some text.

**The rules** are in `src/content.config.ts`:

```ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const lessons = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    order: z.number().int().positive(),
    summary: z.string(),
    serves: z.string(),
    minutes: z.number().int().positive(),
    ingredients: z.array(z.string()).default([]),
    searchHint: z.string().optional(),
    keywords: z.string().optional(),
  }),
});

export const collections = { lessons };
```

- `defineCollection` describes one collection, `glob` finds its files, and `z` (from a library called **zod**) writes the rules. Astro looks for this file by its name, `content.config.ts`.
- `pattern: '*/*.md'` means "every `.md` file one folder down", so every lesson must be inside a course folder.
- Each lesson gets an **id**: its folder plus its file name, like `web/bring-it-to-life`. Later, this is also its address: `/courses/web/bring-it-to-life/`.
- The `schema` is the list of rules for the front matter:
  - `z.string()` means the field must be there, and must be text.
  - `z.number().int().positive()` reads left to right: a number, that is whole, that is above zero. So `order: 2.5` or `order: 0` is an error.
  - `z.array(z.string())` means a list of text. `.default([])` gives a lesson with no ingredients an empty list, so the pages never have to check for a missing one.
  - `.optional()` means the field may be left out.
- `export const collections = { lessons };` tells Astro which collections exist. A collection that isn't in this list isn't loaded. Step 5 adds a second one here.
- From the schema, Astro also writes TypeScript types for each lesson, so the pages in step 4 know that `minutes` is a number and `ingredients` is a list. It updates them when I run `npm run dev`, `npm run check` or `npm run build`.

Astro checks every lesson against these rules **before** it builds anything. If a lesson breaks a rule, the build stops and names the file and the field.

## How I checked

I ran `npm run check`, with 0 errors, and `npm run build`. The build still makes 3 pages, because no page shows the lessons until step 4.

Then I tested the rules. In `web/bring-it-to-life.md`, I changed `minutes: 20` to `minutes: twenty` and ran `npm run check`. It stopped with this error:

```text
[InvalidContentEntryDataError] lessons → web/bring-it-to-life data does not match collection schema.
  minutes: Expected type "number", received "string"
```

It names the lesson (`web/bring-it-to-life`) and the field (`minutes`), and says what it expected. I changed it back to `20`, and the check passed again.

## How it all connects

```mermaid
flowchart TD
    lessons["src/content/lessons: one folder per course"]
    rules["content.config.ts: the rules"]
    list["courses.ts: the list of courses"]

    lessons -->|"every lesson is checked"| rules
    lessons -.->|"folder name = course id"| list
```

The solid arrow is checked now: a lesson that breaks the rules stops the build. The dotted arrow is checked in step 3, where a lesson in a folder that isn't a course id will also stop the build.
