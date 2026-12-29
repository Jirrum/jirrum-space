# Contact

Step 4 of 4 in [Setting up the Home page](README.md).

## What I did

The Contact section is the last part of the home page. It's one panel with a short message on the left and my email on the right, with two buttons:

- **Email me** opens the visitor's email app with my address filled in.
- **Copy email** copies my address, for people who use Gmail in the browser and have no email app set up. It says "Copied" for 2 seconds after a click.

![The Contact section on a wide screen](../images/home-contact.png)

The header's **Get in touch** button goes to `/#contact`, so it scrolls here from any page.

I only show my email here, with no social links. One clear way to reach me is easier than five.

First I made the files for this step:

```bash
touch src/data/contact.ts
touch src/components/Contact.astro
```

### One place for my email

My footer already had my email in its own `const`. Now two components need it, so I moved it to `src/data/contact.ts`:

```ts
export const email = 'edicascietech@gmail.com';
```

Both `Contact.astro` and `Footer.astro` import it:

```ts
import { email } from '../data/contact';
```

If my email ever changes, I change it in one file and both places update.

### The panel

```astro
<section id="contact" class="scroll-mt-14">
  <div class="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
    <div
      data-reveal
      class="relative z-0 overflow-hidden bg-surface p-8 sm:p-12 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16"
    >
      ...
    </div>
  </div>
</section>
```

- `id="contact"` is what `/#contact` scrolls to. `scroll-mt-14` leaves room for my sticky header, so it doesn't cover the top of the section.
- `bg-surface` with no border and square corners, the same as my About section.
- `data-reveal` fades the panel in when you scroll to it, like the other sections.
- On wide screens the panel is a grid with two columns. `minmax(0,1fr)` lets the message take all the space it can, and `auto` makes the email column only as wide as it needs. `lg:items-end` lines both columns up at the bottom.
- On a phone there's no grid, so the two parts stack.

### The soft glow

Two blurred circles sit behind the content:

```astro
<div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
  <div class="absolute -top-16 -left-10 h-56 w-56 rounded-full bg-accent/20 blur-3xl dark:bg-accent/35"></div>
  <div class="absolute -right-10 -bottom-20 h-64 w-64 rounded-full bg-fuchsia-400/15 blur-3xl dark:bg-fuchsia-400/25"></div>
</div>
```

- `blur-3xl` blurs each circle so much it turns into a soft glow: blue in the top left, pink in the bottom right.
- `dark:bg-accent/35` and `dark:bg-fuchsia-400/25` make the glow stronger in dark mode. The same colours that look bright on a light panel almost disappear on a dark one, so dark mode needs more of them.
- Negative positions like `-top-16` push the circles partly outside the panel. `overflow-hidden` on the panel cuts off what sticks out.
- `-z-10` puts the glow behind the text. It only works because the panel has `relative z-0`. Without `z-0`, the glow would go behind the whole page and you wouldn't see it.
- `pointer-events-none` lets clicks pass through the glow, and `aria-hidden="true"` hides it from screen readers, because it's only decoration.

### The message

```astro
<h2 class="mt-3 text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl">
  Let’s build something together.
</h2>
<p class="mt-4 max-w-xl text-lg leading-relaxed text-pretty text-muted">
  Have a project, a role, or a question about my courses? Send me an email.
</p>
```

- `text-balance` makes the lines of the heading about the same length when it wraps.
- `text-pretty` stops the last line of the paragraph from being one word on its own. See the mistakes below.

### The email and the buttons

The Email me button is a normal link:

```astro
<a href={`mailto:${email}`} class="... rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg ...">
  <Icon name="heroicons:envelope" class="h-4 w-4" aria-hidden="true" />
  Email me
</a>
```

- `mailto:` works the same as in my [footer](../footer.md).
- `bg-ink text-bg` swaps the page's colours: dark button in light mode, light button in dark mode.

The Copy email button needs a little JavaScript, so I used Alpine, like my [other interactive parts](../alpine.md). First, the code that runs on a click, at the top of the file:

```ts
const copy = `navigator.clipboard.writeText(${JSON.stringify(email)}).then(() => { copied = true; setTimeout(() => (copied = false), 2000); })`;
```

- `navigator.clipboard.writeText(...)` puts the text on the visitor's clipboard, like pressing Ctrl+C.
- `JSON.stringify(email)` wraps my email in quotes, so it's a proper piece of text inside the code.
- `.then(...)` runs once the copy is done. It sets `copied` to `true`, and `setTimeout(..., 2000)` sets it back to `false` after 2000 milliseconds, which is 2 seconds.

Then the button:

```astro
<div x-data="{ copied: false }">
  ...
  <button
    type="button"
    x-on:click={copy}
    x-bind:class="copied ? 'bg-accent/10 text-accent-hover ring-accent/40' : 'text-ink ring-ink/20 hover:bg-ink/5'"
    class="inline-flex min-w-32 items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium ring-1 transition-colors ring-inset ..."
    x-text="copied ? 'Copied' : 'Copy email'"
  >
    Copy email
  </button>
  <p class="sr-only" aria-live="polite" x-text="copied ? 'Email copied' : ''"></p>
</div>
```

- `x-data="{ copied: false }"` gives this part of the page one value, `copied`, that starts as `false`.
- `x-on:click={copy}` runs my copy code when the button is clicked.
- `x-text` changes the words: "Copied" while `copied` is `true`, "Copy email" otherwise. The "Copy email" inside the button is what shows before Alpine loads.
- `ring-1 ring-inset` draws a thin outline inside the button's edge, so it's the same size as Email me next to it.
- `x-bind:class` adds the colours: gray outline normally, blue text, outline and tint after a click. The `class` list has no colours in it on purpose. If both lists had a text colour, Tailwind wouldn't let the newer one win. The one that wins is whichever comes later in Tailwind's CSS file, so the button might stay gray.
- `min-w-32` keeps the button the same width. "Copied" is shorter than "Copy email", and without it the button would shrink after every click.
- The last `<p>` is for screen readers. `sr-only` hides it on screen, and `aria-live="polite"` makes screen readers read it out when its text changes. So someone who can't see the button still hears "Email copied".

![The Contact section on a phone](../images/home-contact-phone.png)

### Adding it to the page

In `src/pages/index.astro`, under About:

```astro
import Contact from '../components/Contact.astro'; ...
<About />
<Contact />
```

## Mistakes I hit

**One word on its own line.** At first the paragraph ended with "email." alone on the last line, which looks unfinished. `text-pretty` tells the browser to balance the last few lines, so at least two words end up there.

## Good to know

**Copy only works on safe pages.** Browsers only allow copying on `https://` addresses and on `localhost`. If you open your dev server on your phone through your computer's address, like `http://192.168.1.5:4321`, the Copy button won't copy anything. That's not a bug in the code. On the real site with `https://` it works.

## How I checked

- `npm run check` gave 0 errors, 0 warnings and 0 hints, and `npm run build` built the home page.
- From `/courses/`, the header's Get in touch button opens the home page and scrolls to this section.
- Copy email puts my address on the clipboard, shows "Copied" in blue, and goes back to "Copy email" after 2 seconds. The button keeps the same width.
- After the click, the hidden screen reader line says "Email copied".
- I checked the section in light and dark mode, on a wide screen and on a phone.
- The footer's "send an email" link still works after moving my email to `contact.ts`.
