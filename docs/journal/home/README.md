# Setting up the Home page

## The pattern

The home page is the first page visitors see, at `/`. It's one long page made of **sections**, one after another. Each section is its own component in `src/components`, and `src/pages/index.astro` only puts them in order. So the page file stays short, and each section can be read on its own.

Each section has an `id`, like `<section id="about">`. My header already links to two of them: **About** goes to `/#about`, and **Get in touch** to `/#contact`. The `#` part makes the browser scroll down to the section with that `id`.

The Home page is built in five steps, one page each:

1. [**The hero**](1-hero.md): a headline, what I do, two buttons, three numbers and my portrait.
2. **About**: who I am, in more detail.
3. **Projects**: a few of my projects, linking to the [Projects pages](../projects.md).
4. **Courses**: a short list of my courses, linking to the Courses pages.
5. **Contact**: how to reach me.

## How it all connects

```mermaid
flowchart TD
    page["index.astro: the home page"]
    hero["Hero.astro: the first section"]
    helpers["lessons.ts: getCourses()"]
    portrait["portrait.jpg"]
    courses["/courses/: the course list"]

    page -->|"shows"| hero
    helpers -->|"counts the lessons"| hero
    portrait -->|"made smaller by Image"| hero
    hero -->|"Explore the courses"| courses
```

The hero is the only section so far. Each step adds its section to `index.astro`, under the one before it.
