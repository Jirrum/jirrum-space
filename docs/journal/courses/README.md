# Setting up the Courses

## The pattern

My Skills and Experience pages keep their data in TypeScript files. The courses are different: each lesson is long text with headings, code and boxes, so each lesson is its own **Markdown file**. Astro reads these files as a **content collection**: a folder of files that all follow the same rules.

The Courses section is built in five steps, one page each:

1. [**The lessons and the rules**](1-lessons-and-rules.md): the lesson files, the list of courses, and the rules every lesson must follow.
2. [**The lesson boxes**](2-lesson-boxes.md): a Markdown plugin that turns the special parts of a lesson into styled boxes.
3. [**The helpers and the layout**](3-helpers-and-layout.md): one place that joins courses and lessons, and the sidebar around every lesson.
4. [**The lesson pages**](4-lesson-pages.md): one page for each lesson.
5. [**The course pages and the course list**](5-course-pages.md): one page for each course, and the list of all courses.

Visitors will see a list of courses at `/courses/`, a page for each course like `/courses/web/`, and the lessons like `/courses/web/bring-it-to-life/`.

## How it all connects

```mermaid
flowchart TD
    lessons["src/content/lessons: one folder per course"]
    rules["content.config.ts: the rules"]
    list["courses.ts: the list of courses"]
    plugin["lesson-markdown.mjs: the boxes and code boxes"]
    helpers["lessons.ts: getCourses joins them"]
    layout["CourseLayout.astro + LessonNav.astro: the frame and the lesson list"]
    page["[course]/[lesson].astro: one page per lesson"]
    alpine["alpine.js: the checklist and the Copy button"]
    intros["src/content/courses: optional course intros"]
    coursepage["[course]/index.astro: one page per course"]
    listpage["courses/index.astro: the course list"]

    lessons -->|"every lesson is checked"| rules
    lessons -->|"folder name = course id"| helpers
    list --> helpers
    helpers -->|"one course"| layout
    lessons -->|"Markdown becomes HTML"| plugin
    helpers -->|"every lesson"| page
    layout -->|"wraps"| page
    plugin -->|"the lesson's HTML"| page
    alpine -->|"makes it work in the browser"| page
    helpers -->|"every course"| coursepage
    helpers -->|"every course"| listpage
    intros -->|"file name = course id"| coursepage
    layout -->|"wraps"| coursepage
    listpage -->|"a card opens"| coursepage
    coursepage -->|"a lesson opens"| page
```

A lesson that breaks the rules stops the build, and so does a lesson in a folder that isn't a course id, checked by `getCourses()`. The plugin turns every lesson's boxes and code into HTML. The lesson pages bring it all together: each one gets its lesson from `getCourses()`, sits inside the layout, shows the plugin's HTML, and uses Alpine for the ingredients checklist and the Copy buttons. The course pages and the course list ask `getCourses()` too, so every page agrees on which courses and lessons there are. A visitor goes from the list, to a course, to its lessons.
