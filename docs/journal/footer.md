# Setting up the footer

## What I did

First I made the file for the footer:

```bash
touch src/components/Footer.astro
```

### Step 1: The data I need

At the top of `src/components/Footer.astro` I gathered the data the footer needs.

First the links. I am going to show them in my footer too, as a small menu. This is a good thing, because when visitors reach the bottom of my site while reading, they can still go to another part without scrolling all the way back up. I import the same list from `nav.ts` that the header uses, so I only change my links in one place:

```js
import { links } from '../data/nav';
```

Next I added the year, my email and my location:

```js
const year = new Date().getFullYear();
const email = 'you@example.com';
const location = 'City, Country';
```

- `year` is for my copyright line. `new Date().getFullYear()` gets the current year, so I don't have to update it by hand every year. It is the year when the site is built, so a new build each year keeps it right.
- `email` is so visitors can send me a message.
- `location` is the last piece of data I need for now.

`email` and `location` are placeholders for now. I will put my real ones in later, because I'm still not sure which email to use or how to write my location. I'm currently living in the Philippines, so it will probably be that.

### Step 2: The footer menu

I made one link for each item in my list with `links.map(...)`, the same way as in the header:

```astro
<nav aria-label="Footer" class="flex flex-wrap gap-x-5 gap-y-2">
  {links.map((link) => (
    <a href={link.href} class="transition-colors hover:text-ink">
      {link.label}
    </a>
  ))}
</nav>
```

- My page now has two `<nav>` menus, one in the header and one in the footer. `aria-label="Footer"` gives this one a name, so people using a screen reader can tell the two apart.
- `flex-wrap` lets the links go onto a second line when the screen is too narrow for all of them.
- `gap-x-5 gap-y-2` is the space between the links. `x` is the x-axis, side by side. `y` is the y-axis, between lines.

### Step 3: A short line about me

Under the links I wrote one sentence about me, and two links:

```astro
<a href={`mailto:${email}`} class="text-accent underline underline-offset-2 hover:text-accent-hover">
  send an email
</a>
```

- `mailto:` opens the visitor's email app with my address already filled in.
- `` `mailto:${email}` `` puts my `email` value into the link. The backticks and `${...}` let me mix text and a value.
- The other link, "see my work", goes to `/#projects`.

The text and the two links are on separate lines in my code:

```astro
More ways to connect:{' '}
<a href={`mailto:${email}`} class="...">
  send an email
</a>{' '}
or{' '}
<a href="/#projects" class="...">
  see my work
</a>
.
```

When Astro builds my site, it removes the line breaks between them to make the page smaller. A line break was the only space there, so at first my footer said "connect:send an emailorsee my work". `{' '}` puts in one space that Astro keeps.

Now the footer shows a space before and after each link:

![The footer with spaces around the links](images/footer-link-spacing.png)

### Step 4: The bottom line

At the very bottom are my copyright line and my location:

```astro
<p>Copyright &copy; {year} Jirrum. All rights reserved.</p>
<p>{location}</p>
```

- `&copy;` shows the © sign.
- `{year}` shows the year from step 1.
- `flex-col` puts the two lines under each other on a phone, and `sm:flex-row sm:justify-between` puts them side by side, one on the left and one on the right, on bigger screens.

The `<footer>` itself has `mt-auto`. It will push the footer to the bottom of the screen when a page is short. That only works inside a layout that fills the whole screen height, so it does nothing yet. I will set that up in the layout step.

## How I checked

I ran `npm run build` and it built with no errors.

Then I put the footer under the header on my default page, `src/pages/index.astro`, the same way I tested the header:

```js
import Footer from '../components/Footer.astro';
```

```astro
<body>
  <Header />
  <Footer />
</body>
```

On a narrow window, the footer shows under the phone menu.

On a wide window, I couldn't see it at first. The footer was there, but the project dropdown was covering it:

- The dropdown uses `absolute`, so it floats on top of what comes after the header instead of pushing it down.
- My page has nothing between the header and the footer yet, so the footer sits right where the dropdown is.
- The dropdown stays open because I haven't added Alpine.js yet.

So nothing is wrong with the footer. It will show properly once Alpine closes the dropdown and my page has real content.
