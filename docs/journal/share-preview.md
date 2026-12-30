# Setting up the tab icon and link previews

## What I did

Two things were missing from my site:

- **Google still showed the Astro icon** next to my site, even though my tab icon was my own logo.
- **Links had no preview.** When I sent `jeromeedica.com` in Messenger, it showed only the address, with no picture or title.

Both are fixed in `<head>` in `src/layouts/Base.astro`, the layout every page uses, so every page gets them at once.

### Step 1: My real domain

In `astro.config.mjs`:

```js
site: 'https://www.jeromeedica.com',
```

`site` tells Astro my site's full address. Link previews need full links, like `https://www.jeromeedica.com/og.png`, not only `/og.png`, because Messenger reads my page from outside my site. Astro builds those full links from `site`, so it has to be my real domain.

### Step 2: The icons

I put two new files in `public`, next to my `favicon.ico` and `favicon.svg`:

- `og.png`: the preview picture, 1200 × 630 pixels, the size Facebook and Messenger use. I designed it myself: my portrait in a white frame, "Now Live", a short line about my site, my topics and my domain, on a bright blue-purple background, with my logo faint in the top-right corner.
- `apple-touch-icon.png`: my logo at 180 × 180, for when someone saves my site to an iPhone home screen.

![The link preview picture: my portrait, "Now Live", my topics and jeromeedica.com on a blue-purple background, with my logo faint behind them](../../public/og.png)

Then I listed the icons in `<head>`:

```astro
<link rel="icon" href="/favicon.ico" sizes="48x48" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
```

- Browsers look for `/favicon.ico` on their own, so my tab icon already worked. Google prefers icons the page lists itself.
- `sizes="48x48"` matters for Google. It only uses icons that are 48 pixels or bigger, and my `favicon.ico` has a 48 × 48 size inside it.
- The `.svg` icon stays sharp at any size, for browsers that support it.

### Step 3: The link preview

At the top of `Base.astro`:

```ts
interface Props {
  title: string;
  description?: string;
  image?: ImageMetadata;
  type?: 'website' | 'article';
}

const fullTitle = `${title} | Jirrum Space`;
const canonical = new URL(Astro.url.pathname, Astro.site);
const shared = image ? await getImage({ src: image, width: 1200, format: 'jpg' }) : undefined;
const preview = new URL(shared ? shared.src : '/og.png', Astro.site);
```

- `image` is optional. A blog post or project page passes its cover picture. Every other page uses `og.png`.
- `new URL(path, Astro.site)` joins a path with my domain into a full link.
- `getImage(...)` is Astro's way to make a copy of a picture at a set size. Covers can be big, so it makes a 1200 pixel wide JPG, small enough for Messenger.
- The default `description` is now a real sentence about me. Before, it was just "Jirrum Space", so Google picked random text from my page instead.

Then the tags in `<head>`:

```astro
<link rel="canonical" href={canonical} />

<meta property="og:site_name" content="Jirrum Space" />
<meta property="og:type" content={type} />
<meta property="og:title" content={fullTitle} />
<meta property="og:description" content={description} />
<meta property="og:url" content={canonical} />
<meta property="og:image" content={preview} />
<meta name="twitter:card" content="summary_large_image" />
```

- `og:` tags are **Open Graph** tags. Messenger, Facebook and LinkedIn read them to build the preview: the title, the short text under it and the picture.
- `twitter:card` with `summary_large_image` asks X for a big picture instead of a small square.
- `canonical` tells Google the one real address of each page. My site also opens at my old Vercel address, and this says which one counts.

### Step 4: Covers for posts and projects

My blog post page passes its cover, and my project page passes its picture:

```astro
<Base title={title} description={summary} image={cover} type="article">
```

```astro
<Base title={name} description={summary} image={image} type="article">
```

So when I share a blog post, the preview shows that post's cover and summary, not my home banner.

## Good to know

**Google doesn't update right away.** Google shows the icon and text it saved the last time it read my site. After I publish, I can ask it to read my home page again in Google Search Console with **URL inspection → Request indexing**. It can still take days or weeks for the new icon to show.

**Messenger remembers old previews too.** If a link was shared before, Messenger may keep the old one. Facebook's [Sharing Debugger](https://developers.facebook.com/tools/debug/) shows what it sees, and **Scrape Again** makes it read my page again.

## How I checked

- `npm run check` gave 0 errors, 0 warnings and 0 hints, and `npm run build` built every page.
- In the built `dist/index.html`, the `og:image` is `https://www.jeromeedica.com/og.png`.
- In the built page of my newest blog post, the `og:image` points to a 1200 pixel wide JPG of its cover.
