# The lessons and the rules

Step 1 of 5 in [Setting up the Courses](README.md).

## What I did

First I made the folders and files for this step:

```bash
mkdir -p src/content/lessons
touch src/data/courses.ts
touch src/content.config.ts
```

**The lesson files.** The lessons live in `src/content/lessons/`, with one folder for each course:

```text
src/content/lessons/
└── chatbot/        7 lessons
```

That's 7 lessons in my first course, Chat with Pixel. Each file name is lowercase with dashes, like `memory.md`, because it becomes part of the lesson's address later. **The folder decides the course**: `chatbot/memory.md` belongs to the `chatbot` course. No line inside the file says which course it's in, so a lesson can't sit in one course and claim another.

Each lesson starts with **front matter**: facts about the lesson between two `---` lines, written in a format called YAML. The lesson itself comes after it:

```md
---
title: Memory
order: 4
summary: Give the chat a memory, so Gemini remembers the whole conversation while the program runs.
audience: Anyone who finished the previous lesson
minutes: 15
needs:
  - Your gemini-chatbot folder with 02-chat-loop
  - The virtual environment turned on, with (.venv) showing
---

## Why Gemini forgets

Gemini keeps nothing between calls. ...

## Let’s build
```

- Every line in the front matter is `name: value`.
- `title` is the lesson's name: the big heading on its page and its entry in the sidebar.
- `summary` is one sentence about the lesson, shown under the title and in the course's list of lessons.
- `audience` says who the lesson is for, like "Anyone who finished the previous lesson".
- `order` is the lesson's position inside its course: 1, 2, 3 and so on.
- `minutes` is a number, not "15 minutes". That way the course card can add up the times of all its lessons later.
- `needs` is a **list** of what to have ready before the lesson: each line that starts with `- ` is one item.
- `searchHint` and `keywords` are for the [site search](../search.md). `searchHint` replaces the summary under the lesson's name in the results, and `keywords` are extra words that find the lesson. They are optional, so a lesson can leave them out.
- If a value contains `: `, it must be in quotes. Otherwise YAML reads it as another name and value.

**The lesson body** is plain Markdown (`##` headings, lists, tables, links, pictures) plus two special parts.

A picture is written `![what it shows](path)`. The pictures live in `src/assets/images/courses/`, with one folder per course, so a lesson points to them with a path like `../../../assets/images/courses/chatbot/python-add-to-path.png`. Astro then turns them into small WebP files, the same as my other images. The text in the brackets is the **alt text**: what a screen reader says instead of the picture. Only the "Get ready" lesson has pictures, for the screens students click through for the first time.

The two special parts:

- **Boxes** start with `:::name` and end with `:::`. A lesson uses the ones it needs:

  | Box                                       | What it is                                                                                                              |
  | ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
  | `:::analogy`                              | A comparison with everyday life, for a tricky idea                                                                      |
  | `:::map[In everyday life \| In the code]` | A two-column table: each line `left \| right` matches one thing with its meaning. The column names are in the brackets. |
  | `:::check`                                | What you should see when it works, and what to check if it doesn't                                                      |
  | `:::own`                                  | Ideas to make it your own                                                                                               |
  | `:::note[Using macOS or Linux?]`          | An extra note with its own title                                                                                        |

- **Code blocks** have a language and sometimes a file name after the three backticks, like ` ```python chat.py `. The file name shows which file the code goes in.

Plain Markdown doesn't know these boxes or file names. Step 2 adds a plugin that turns them into styled boxes.

**The list of courses** is in `src/data/courses.ts`:

```ts
import chatWithPixel from '../assets/images/courses/chat-with-pixel.png';

export const courses = [
  {
    id: 'chatbot',
    topic: 'Python and Gemini',
    level: 'Beginner',
    icon: 'heroicons:chat-bubble-left-right',
    color: 'emerald',
    image: chatWithPixel,
    title: 'Chat with Pixel',
    text: 'Build Pixel, your own AI chatbot in Python, powered by Google’s Gemini: it remembers, has a personality and understands commands.',
  },
] as const;
```

- `id` is the name of the course's folder, so `id: 'chatbot'` goes with `src/content/lessons/chatbot/`.
- `topic` and `level` are the plain words on the course card, and `title` and `text` are its name and description.
- `image` is the course's banner, imported from `src/assets/images/courses/`. `icon` and `color` make a picture instead, for a course that has no banner. Step 5 shows both.
- The courses show on the site in the order of this list. To make a course the first card, I move it to the top.
- Two more lists in the same file hold courses that aren't built yet: `upcoming` for the next one, and `later` for the ones after it. Step 5 shows them as a "Coming next" card and a "Later on the roadmap" list.
- `as const` tells TypeScript that these values never change, so it knows each one exactly. For example, it knows `color` is exactly `'emerald'`, not just some text.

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
    audience: z.string(),
    minutes: z.number().int().positive(),
    needs: z.array(z.string()).default([]),
    searchHint: z.string().optional(),
    keywords: z.string().optional(),
  }),
});

export const collections = { lessons };
```

- `defineCollection` describes one collection, `glob` finds its files, and `z` (from a library called **zod**) writes the rules. Astro looks for this file by its name, `content.config.ts`.
- `pattern: '*/*.md'` means "every `.md` file one folder down", so every lesson must be inside a course folder.
- Each lesson gets an **id**: its folder plus its file name, like `chatbot/memory`. Later, this is also its address: `/courses/chatbot/memory/`.
- The `schema` is the list of rules for the front matter:
  - `z.string()` means the field must be there, and must be text.
  - `z.number().int().positive()` reads left to right: a number, that is whole, that is above zero. So `order: 2.5` or `order: 0` is an error.
  - `z.array(z.string())` means a list of text. `.default([])` gives a lesson with no `needs` an empty list, so the pages never have to check for a missing one.
  - `.optional()` means the field may be left out.
- `export const collections = { lessons };` tells Astro which collections exist. A collection that isn't in this list isn't loaded. Step 5 adds a second one here.
- From the schema, Astro also writes TypeScript types for each lesson, so the pages in step 4 know that `minutes` is a number and `needs` is a list. It updates them when I run `npm run dev`, `npm run check` or `npm run build`.

Astro checks every lesson against these rules **before** it builds anything. If a lesson breaks a rule, the build stops and names the file and the field.

## How I checked

I ran `npm run check`, with 0 errors, and `npm run build`. The build still makes 3 pages, because no page shows the lessons until step 4.

Then I tested the rules. In `chatbot/memory.md`, I changed `minutes: 15` to `minutes: twenty` and ran `npm run check`. It stopped with this error:

```text
[InvalidContentEntryDataError] lessons → chatbot/memory data does not match collection schema.
  minutes: Expected type "number", received "string"
```

It names the lesson (`chatbot/memory`) and the field (`minutes`), and says what it expected. I changed it back to `15`, and the check passed again.
