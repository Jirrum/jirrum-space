# Setting up the Home page

## The pattern

The home page is the first page visitors see, at `/`. It's one long page made of **sections**, one after another. Each section is its own component in `src/components`, and `src/pages/index.astro` only puts them in order. So the page file stays short, and each section can be read on its own.

Each section has an `id`, like `<section id="about">`. My header already links to two of them: **About** goes to `/#about`, and **Get in touch** to `/#contact`. The `#` part makes the browser scroll down to the section with that `id`.

The Home page is built in four steps, one page each:

1. [**The hero**](1-hero.md): a headline, what I do, two buttons, three numbers and my portrait.
2. [**The logo band**](2-platforms.md): the platforms and tools I build with, sliding in one row.
3. [**About**](3-about.md): who I am, in more detail.
4. [**Contact**](4-contact.md): how to reach me, with my email and a copy button.

## How it all connects

```mermaid
flowchart TD
    page["index.astro: the home page"]
    hero["Hero.astro: the first section"]
    band["Platforms.astro: the logo band"]
    about["About.astro: who I am"]
    helpers["lessons.ts: getCourses()"]
    portrait["portrait.jpg"]
    platforms["platforms.ts: the logos"]
    contact["Contact.astro: how to reach me"]
    aboutData["about.ts: my facts and numbers"]
    contactData["contact.ts: my email"]
    footer["Footer.astro: the footer"]
    skills["skills.ts: totalTools"]
    courses["/courses/: the course list"]

    page -->|"shows"| hero
    page -->|"shows"| band
    page -->|"shows"| about
    page -->|"shows"| contact
    helpers -->|"counts the lessons"| hero
    portrait -->|"made smaller by Image"| hero
    platforms -->|"gives the logos"| band
    aboutData -->|"gives the words and lists"| about
    skills -->|"counts the tools"| about
    contactData -->|"gives the email"| contact
    contactData -->|"gives the email"| footer
    hero -->|"Explore the courses"| courses
```

Each step adds its section to `index.astro`, under the one before it.
