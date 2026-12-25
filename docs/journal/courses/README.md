# Setting up the Courses

## The pattern

My Skills and Experience pages keep their data in TypeScript files. The courses are different: each lesson is long text with headings, code and boxes, so each lesson is its own **Markdown file**. Astro reads these files as a **content collection**: a folder of files that all follow the same rules.

The Courses section is built in five steps, one page each:

1. [**The lessons and the rules**](1-lessons-and-rules.md): the lesson files, the list of courses, and the rules every lesson must follow.
2. [**The lesson boxes**](2-lesson-boxes.md): a Markdown plugin that turns the special parts of a lesson into styled boxes.
3. **The helpers and the layout**: one place that joins courses and lessons, and the sidebar around every lesson.
4. **The lesson pages**: one page for each lesson.
5. **The course pages and the course list**: one page for each course, and the list of all courses.

Visitors will see a list of courses at `/courses/`, a page for each course like `/courses/web/`, and the lessons like `/courses/web/bring-it-to-life/`.

## How it all connects

```mermaid
flowchart TD
    lessons["src/content/lessons: one folder per course"]
    rules["content.config.ts: the rules"]
    list["courses.ts: the list of courses"]
    plugin["lesson-markdown.mjs: the boxes and code boxes"]

    lessons -->|"every lesson is checked"| rules
    lessons -.->|"folder name = course id"| list
    lessons -->|"Markdown becomes HTML"| plugin
```

The solid arrows work now: a lesson that breaks the rules stops the build, and the plugin turns every lesson's boxes and code into HTML. The dotted arrow is checked in step 3, where a lesson in a folder that isn't a course id will also stop the build.
