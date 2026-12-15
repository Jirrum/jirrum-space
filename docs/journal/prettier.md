# Setting up Prettier

## What I did

First I installed Prettier using Git Bash in the VS Code terminal:

```bash
npm install -D prettier@^3.10.2 prettier-plugin-astro@^1.1.2 prettier-plugin-tailwindcss@^0.8.1 @astrojs/check@^0.9.12 typescript@^6.0.3
```

`-D` means "only for building". These tools help me while I code, but they are not part of the finished website.

- `prettier` formats my code, so every file looks the same.
- `prettier-plugin-astro` teaches Prettier how to read `.astro` files.
- `prettier-plugin-tailwindcss` sorts my Tailwind classes into the same order every time.
- `@astrojs/check` and `typescript` check my code for mistakes, like a wrong type or a missing prop.

Then I created a file in the root folder, `.prettierrc`, using `touch`, the same way I create every new file:

```bash
touch .prettierrc
```

Inside it I wrote:

```json
{
  "singleQuote": true,
  "printWidth": 120,
  "plugins": ["prettier-plugin-astro", "prettier-plugin-tailwindcss"],
  "tailwindStylesheet": "./src/styles/global.css",
  "overrides": [{ "files": "*.astro", "options": { "parser": "astro" } }]
}
```

### How .prettierrc works, in small words

- `singleQuote` uses `'single'` quotes instead of `"double"` quotes in my code.
- `printWidth` is how long a line can be before Prettier breaks it into more lines. Mine is 120 characters.
- `plugins` turns on the two plugins I installed.
- `tailwindStylesheet` tells the Tailwind plugin where my stylesheet is, so it knows my own classes too, like `bg-surface` and `text-ink`.
- `overrides` says: for every `.astro` file, read it as Astro code.

Then I created `.prettierignore` in the root folder, also with `touch`:

```bash
touch .prettierignore
```

Inside it I wrote:

```
# Lessons and intros use ::: boxes that Prettier's Markdown formatter would rewrap.
src/content/
package-lock.json
```

### What .prettierignore does

It is a list of things Prettier should skip when it formats my project.

- The line starting with `#` is a comment, a note for people. Prettier ignores it.
- `src/content/` is where my lessons will go later. They use `:::` boxes, and Prettier would rewrap them and could break them. The folder doesn't exist yet, but the rule is ready before the lessons arrive.
- `package-lock.json` is made and managed by npm, so Prettier should leave it alone.

### We already have .gitignore, so why a separate ignore file for Prettier?

The two files answer different questions:

- `.gitignore` says what Git should **not save** in the repo, like `node_modules/` and `dist/`.
- `.prettierignore` says what Prettier should **not format**.

Prettier already reads `.gitignore` too, so it skips `node_modules/` and `dist/` without me listing them again. But my lessons and `package-lock.json` are different: I **want** Git to save them, so they can't go in `.gitignore`. I only want Prettier to leave them alone. That's why they need their own file.

Then I added these 3 scripts inside `package.json`:

```json
"check": "astro check",
"format": "prettier --write .",
"format:check": "prettier --check .",
```

### What each script does

If you open `package.json` and look inside `"scripts"`, you will see a list like this. Each line has a **short name** on the left and the **real command** on the right. Instead of typing the whole command, I type `npm run` and the short name, for example `npm run format`, and npm runs the command for me.

The scripts `dev`, `build` and `preview` were already there from the Astro starter. I added the three below.

- `npm run check` checks every `.astro` and `.ts` file for type mistakes. It should say **0 errors**.
- `npm run format` formats every file in the project. `--write` means it saves the changes. The `.` means "this whole folder".
- `npm run format:check` only reports which files are not formatted, without changing them. It is useful later, when a robot checks my code on GitHub.

Then inside the `.vscode` folder I created `settings.json`, also with `touch`:

```bash
touch .vscode/settings.json
```

Inside it I wrote:

```json
{
  "files.associations": {
    "*.css": "tailwindcss"
  },
  "emmet.includeLanguages": {
    "astro": "html"
  },
  "html.autoClosingTags": true,
  "files.autoSave": "onFocusChange",
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true
}
```

### What each setting does

These settings are only for this project, and they travel with it, so anyone who opens the project gets them too.

- `files.associations` makes VS Code read my `.css` files as Tailwind CSS, so it understands `@theme` and `@apply` instead of marking them as errors.
- `emmet.includeLanguages` lets me use Emmet shortcuts in `.astro` files, like typing `div.card` and pressing Tab.
- `html.autoClosingTags` writes the closing tag for me: when I type `<p>`, VS Code adds `</p>`.
- `files.autoSave` saves the file when I click away from it.
- `editor.defaultFormatter` tells VS Code to use Prettier to format my code.
- `editor.formatOnSave` formats the file every time it is saved.

I used `onFocusChange` for auto save, not `afterDelay`, because VS Code does not format files that are saved by the delay timer.

Then inside `extensions.json` I added these two to the recommendations: `"bradlc.vscode-tailwindcss"` and `"esbenp.prettier-vscode"`.

### What the recommendations do

When someone opens this project, VS Code asks them to install these extensions:

- `astro-build.astro-vscode` (already there): Astro support.
- `bradlc.vscode-tailwindcss`: Tailwind class suggestions and colour previews.
- `esbenp.prettier-vscode`: the Prettier extension that formats on save.

It is a suggestion, not a rule. It helps anyone who works on the project use the same tools as me.

## What I learned

- Files that start with a dot, like `.prettierrc`, are config files. They go in the root folder.
- An ignore file is a list of things a tool should skip: `.prettierignore` for Prettier, `.gitignore` for Git.
- Scripts in `package.json` are short names for longer commands.
- `-D` means "only for building". These tools help me while I code, but they are not part of the finished website.

## How I checked

`npm run format` formatted my files, and `npm run check` said 0 errors.

## Something I found out later

At the header step I learned that Prettier also formats the code blocks inside my Markdown docs, and it uses the label after the three backticks to decide how.

In `header.md` I had my imports in a block labelled `astro`. They were only the import lines, without the `---` around them, so Prettier read them as page text and joined them together:

```
import {Image} from 'astro:assets'; import {links} from '../data/nav'; import socialMedia from
'../assets/images/projects/social-media-prototype.jpg'; import oeeCharge from ...
```

I fixed it by labelling those blocks `js`. Prettier formats them as JavaScript, so each import stays on its own line:

````md
```js
import { Image } from 'astro:assets';
import { links } from '../data/nav';
```
````

My rule for code blocks in my docs:

- Code from between the `---` lines (imports, `const ...`): label it `js`.
- HTML-like parts (`<header>`, `<Footer />`): label it `astro`.
