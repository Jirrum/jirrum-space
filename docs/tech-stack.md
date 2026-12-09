# Tech stack

| Tool             | What it does                           | Why I chose it                             |
| ---------------- | -------------------------------------- | ------------------------------------------ |
| Astro 7          | Builds my pages into plain HTML        | Fast site, no JavaScript unless I add it   |
| Tailwind CSS v4  | Styling with utility classes           | Design tokens live in CSS, no config file  |
| Alpine.js        | Small interactions (menu, copy button) | Written right in the HTML, tiny size       |
| TypeScript       | Checks my data and props               | Typos become errors before the site breaks |
| Prettier         | Formats my code on save                | Every file looks the same automatically    |
| Git + GitHub     | Saves every version                    | History shows how I built it, step by step |
| Vercel (planned) | Hosts the site                         | Detects Astro and deploys on every push    |

### These are the tools I'm going to use. I don't need a database for this project, because this will serve as a static portfolio: my content lives in Markdown and data files inside the repo, and Astro turns them into plain HTML when I build the site. Nobody signs up, logs in or saves anything on a server, so there's nothing a database would need to store.
