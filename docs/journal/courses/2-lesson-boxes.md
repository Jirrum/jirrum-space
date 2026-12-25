# The lesson boxes

Step 2 of 5 in [Setting up the Courses](README.md).

## What I did

Markdown alone shows `:::analogy` as plain text, and code blocks as plain grey text with no file name. This step adds a **plugin**: code that changes how Markdown turns into HTML.

**The Markdown engine.** Astro 7 uses an engine called **Sätteri** to turn Markdown into HTML. I installed its package:

```bash
npm install @astrojs/markdown-satteri@^0.4.10
```

Then I made the folder and file for the plugin:

```bash
mkdir -p src/plugins
touch src/plugins/lesson-markdown.mjs
```

**The config.** `astro.config.mjs` gets a `markdown` block:

```js
import { satteri } from '@astrojs/markdown-satteri';
import { lessonCode, lessonBoxes } from './src/plugins/lesson-markdown.mjs';

export default defineConfig({
  ...
  markdown: {
    syntaxHighlight: false,
    processor: satteri({
      features: { directive: true },
      mdastPlugins: [lessonCode, lessonBoxes],
    }),
  },
  ...
});
```

- `directive: true` lets Sätteri read the `:::name` boxes. These are called **directives**.
- `mdastPlugins` runs my two plugins, in this order: first the code, then the boxes. Sätteri skips the inside of a box once a plugin has replaced it, so any code inside a box must already be styled before the box is built.
- `syntaxHighlight: false` turns off Shiki, Astro's code colouring. If it stays on, it replaces my code boxes with its own and they lose their style.

**The plugin** is `src/plugins/lesson-markdown.mjs`. Sätteri reads a lesson into a tree of **nodes**: a paragraph, a list, a code block, a box. The plugin finds the nodes it cares about and swaps each one for new HTML:

| In the lesson                 | Becomes                                                   |
| ----------------------------- | --------------------------------------------------------- |
| ` ```html index.html `        | A dark code box labelled `index.html`, with a Copy button |
| ` ```text `                   | The same dark box, labelled "output", with no Copy button |
| `` `x-data` ``                | A small grey code chip                                    |
| `:::analogy`                  | An amber "In the kitchen" box                             |
| `:::taste`                    | A green "Taste test" box                                  |
| `:::own`                      | A blue "Make it your own" box                             |
| `:::note[Title]`              | A blue box with its title in bold                         |
| `:::map[Left \| Right]`       | A two-column table                                        |
| A bullet list in the lesson   | A card with a blue tick in front of each item             |
| A numbered list in the lesson | Items with blue number circles                            |

**Making HTML.** Two small helpers build every new node:

```js
const el = (tag, className, children = []) => ({
  type: 'box',
  data: { hName: tag, hProperties: className ? { className } : {} },
  children,
});
const text = (value) => ({ type: 'text', value });
```

- `el('aside', 'mt-8 p-6', [...])` becomes `<aside class="mt-8 p-6">...</aside>`. `hName` is the tag, and `hProperties` holds its attributes.
- `text('Copy')` is plain text inside an element.

**The boxes.** The three plain boxes share one function, and only their label and colours change:

```js
const boxes = {
  analogy: {
    label: 'In the kitchen',
    box: 'ring-1 ring-amber-300/70 dark:ring-amber-300/25',
    text: 'text-amber-700 dark:text-amber-300',
  },
  taste: {
    label: 'Taste test',
    box: 'ring-1 ring-emerald-300/70 dark:ring-emerald-300/25',
    text: 'text-emerald-700 dark:text-emerald-300',
  },
  own: { label: 'Make it your own', box: 'ring-1 ring-accent/30', text: 'text-accent' },
};
```

- `box(node)` looks up the box by its name and builds an `<aside>` with the label on top and the lesson's text below.
- A title in brackets replaces the label: `:::analogy[A pinch of salt]`. `takeLabel()` finds it, because Sätteri gives the title to the box as its first paragraph, marked `directiveLabel`.
- `:::note` must have a title. Without one, the build stops with "`:::note` needs a title".
- A name that isn't in the list stops the build too: "Unknown box :::owner. Use analogy, taste, own, note or map."
- `inner` is a list of classes shared by every box, for the paragraphs and lists inside it. `*:` styles every direct child, and `[&>ul]:` styles every list directly inside.

**The map.** `map(node)` builds the two-column table:

- `splitRow()` splits a line at its first `|`: everything before is the left cell, everything after is the right cell.
- The headings come from the title, like `:::map[Alpine says | In the kitchen]`, and each line of the list becomes one row.
- On small screens the two cells stack (`grid-cols-1`), and from the `sm` size up they sit side by side (`sm:grid-cols-2`).
- A map without headings, without a list, or with a line that has no `|` stops the build and says what's missing.

**The lists.** `lessonList(node)` styles the lists that sit directly in the lesson, not inside a box:

- A bullet list becomes a card, with a small blue tick inside an outlined circle in front of each item. Lessons use it for lists like "What you learned". The circle has no fill, like my pills and timeline dot.
- A numbered list gets an outlined blue circle with the number, the same style as the lesson numbers on a course page. `node.start ?? 1` means it counts from the list's first number, or from 1.
- Lists inside a box are left to that box (`ctx.parent(node)?.type === 'root'` checks that the list sits directly in the lesson).
- Sätteri puts the text of each list item inside a paragraph. `itemContent(item)` takes the text out of that paragraph when an item has only one, so the paragraph's spacing doesn't push the text away from its tick or number. An item with more than one part keeps its parts as they are.

**The tick is a Heroicon.** Every icon on my site comes from Heroicons. In an `.astro` file I use the `Icon` component, but the plugin builds HTML pieces, not Astro components, so it can't use `Icon`. Instead it reads the icon from the same Heroicons package that `Icon` uses:

```js
import { icons } from '@iconify-json/heroicons';

function heroicon(name, className) {
  const icon = icons.icons[name];
  const shape = icon?.body.match(/^<(\w+)([^>]*)\/>$/);
  if (!shape) throw new Error(`Heroicon "${name}" is missing or has more than one shape.`);
  const attributes = Object.fromEntries(
    [...shape[2].matchAll(/([\w-]+)="([^"]*)"/g)].map(([, key, value]) => [key, value]),
  );
  return {
    type: 'box',
    data: {
      hName: 'svg',
      hProperties: {
        className,
        viewBox: `0 0 ${icon.width ?? icons.width} ${icon.height ?? icons.height}`,
        'aria-hidden': 'true',
      },
    },
    children: [{ type: 'box', data: { hName: shape[1], hProperties: attributes }, children: [] }],
  };
}

const tick = () =>
  el('span', 'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-accent text-accent', [
    heroicon('check-16-solid', 'h-3 w-3'),
  ]);
```

- `icons.icons[name]` is one icon from the package. Its `body` is the inside of the SVG as text, like `<path fill="currentColor" d="..."/>`.
- The first `match()` checks that the body is one shape, and takes its tag name (`path`) and its attributes as text. If the name is wrong or the icon has more than one shape, the build stops and says so.
- The second `matchAll()` turns the attributes text into an object, like `{ fill: 'currentColor', d: '...' }`, so the plugin can build the `<path>` like any other piece.
- `viewBox` is the icon's size. `check-16-solid` is 16 by 16. Icons without their own size use the set's size, `icons.width`.
- `aria-hidden="true"` hides the icon from screen readers. The list item's text already says everything.
- `tick()` puts the icon in the outlined circle. `check-16-solid` is the version Heroicons draws for small sizes, so it stays sharp at `h-3`.

**The code box.** `codeBlock(node)` builds the dark box:

```js
const lang = node.lang ?? '';
const copyable = lang !== 'text';
const label = node.meta || (copyable ? lang : 'output') || 'code';
```

- `node.lang` is the word right after the backticks, like `html`, and `node.meta` is anything after it, like `index.html`.
- The label is the file name if there is one, otherwise the language. A `text` block is for output, so it's labelled "output" and gets no Copy button.
- The Copy button has `x-on:click="copy()"`, and the box has `x-data="copyCode"`. That Alpine component comes in step 4, so the buttons don't work before then.
- `aria-live="polite"` makes screen readers announce "Copied!" when the text changes.

**Putting text back.** The directive syntax also reads a single `:` inside normal text as a small directive, so `10:30` or `Note:this` would lose its colon. `restore()` turns these back into the text they were.

**The two plugins** at the end of the file are what `astro.config.mjs` imports:

```js
export const lessonCode = defineMdastPlugin({
  name: 'lesson-code',
  code(node, ctx) { ... },
  inlineCode(node, ctx) { ... },
});

export const lessonBoxes = defineMdastPlugin({
  name: 'lesson-boxes',
  list(node, ctx) { ... },
  containerDirective(node, ctx) { ... },
  leafDirective(node, ctx) { ... },
  textDirective(node, ctx) { ... },
});
```

- Each function is named after the kind of node it handles, and Sätteri calls it for every node of that kind.
- `ctx.replaceNode(node, newNode)` swaps the node for the new HTML.
- `inlineCode` handles code inside a sentence, like `x-data`. It becomes a small chip: `rounded-md bg-surface px-1.5 py-0.5 font-mono text-[0.9em] text-ink ring-1 ring-border`. `text-[0.9em]` makes it a little smaller than the text around it, because code letters look bigger. It keeps `rounded-md`, like the Copy button, because it sits inside a line of text.
- A `containerDirective` is a `:::` box with text inside. `leafDirective` (`::name`) and `textDirective` (`:name`) are the ones `restore()` turns back into text.

**The lesson text styles.** The plugin's boxes bring their own classes, but plain Markdown (headings, paragraphs, quotes and links) needs styles too. They go at the end of `global.css`:

```css
.lesson-body > h2 {
  @apply mt-12 text-2xl font-semibold tracking-tight text-ink;
}
.lesson-body > h3 {
  @apply mt-8 text-lg font-semibold text-ink;
}
.lesson-body > p {
  @apply mt-4 text-[17px] leading-8 text-ink/80;
}
.lesson-body > blockquote {
  @apply mt-8 border-l-2 border-accent pl-5 text-xl leading-relaxed font-medium text-ink;
}
.lesson-body a {
  @apply font-medium text-accent hover:underline;
}
.lesson-body strong {
  @apply font-semibold text-ink;
}
```

- `.lesson-body` is the class the lesson page will put around the lesson's text in step 4.
- `>` means "directly inside", so these rules style the lesson's own headings and paragraphs, but not the ones inside a box, which has its own classes.
- `@apply` uses Tailwind classes inside CSS, because Markdown can't put classes on its own headings.

**Clearing the cache.** Astro saves the HTML it made from each lesson. After I change the plugin, I clear that saved copy, or I might still see the old output:

```bash
rm -rf node_modules/.astro .astro/data-store.json
```

I stop the dev server first, and start it again after.

## How I checked

`npm run build` still passed with no new warnings. The boxes don't show anywhere yet, because no page shows a lesson until step 4. To check that the plugin runs, I changed `:::own` to `:::owner` in the same lesson and built again. The plugin stopped the build:

```text
Error rendering web/bring-it-to-life.md: Unknown box :::owner. Use analogy, taste, own, note or map.
```

I changed it back to `:::own`, and the build passed.
