# Rajesh Sudam — Portfolio


Then open <http://localhost:8000>.

If you prefer Node:

```bash
npx serve .
```

## Edit the content

Everything you would normally change lives in **`assets/js/content.js`**. Open it in any text editor. Each section is a JavaScript object with plain text in quote marks. Change the text, keep the commas and brackets, save, and refresh the page.

| What you want to change | Where in `content.js` |
| --- | --- |
| Name, email, location, LinkedIn, GitHub, CV path | `PROFILE.meta` |
| Hero headline, intro, buttons, quick facts | `PROFILE.hero` |
| Terminal lines in the hero | `PROFILE.terminal.lines` |
| The scrolling status strip | `PROFILE.ticker` |
| The four at-a-glance numbers | `PROFILE.stats` |
| About text and the four "what I do" cards | `PROFILE.about` |
| Jobs (add a new one at the top of the list) | `PROFILE.experience.jobs` |
| Projects and the workbench concept | `PROFILE.projects` |
| Skills groups | `PROFILE.skills.groups` |
| Degrees, certifications, achievements | `PROFILE.education` |
| Freelance services | `PROFILE.services` |
| Contact heading, links and work-authorisation note | `PROFILE.contact` |
| Footer line and status | `PROFILE.footer` |

To add a job, copy one `{ ... }` block inside `PROFILE.experience.jobs`, paste it at the top of the list, and edit the fields. The same pattern works for projects and skills.

## Replace the CV

The download button points to `assets/Rajesh-Sudam-CV.pdf`. Either replace that file with your latest PDF (keep the same filename), or update the three paths in `content.js`:

- `PROFILE.meta.cv`
- `PROFILE.hero.secondaryCta.href`
- the `CV` entry in `PROFILE.contact.links`

The PDF included here is a clean, general two-page CV generated in December 2026. Replace it whenever you update your CV.

## Change the default theme

The site opens in **Paper** mode. The toggle in the header switches to **CRT** and remembers the choice in `localStorage`.

To start in CRT mode instead, open `assets/js/app.js` and change:

```js
let savedTheme = "paper";
```

to:

```js
let savedTheme = "crt";
```

## Publish it

The folder is already a complete static website. Upload it as-is to any static host:

- **GitHub Pages:** push the folder to a repository, then enable Pages on the main branch.
- **Netlify Drop:** drag the folder onto <https://app.netlify.com/drop>.
- **Vercel / Cloudflare Pages:** import the folder; there is no build command and the output directory is the folder itself.

No server, database or environment variables are required.

## Notes

- The LinkedIn URL in `content.js` (`linkedin.com/in/rajesh-sudam`) is the one from your draft — confirm it is correct before publishing.
- Fonts (VT323 and IBM Plex Mono) load from Google Fonts. Offline, the site falls back to your system's monospace font.
- The theme preference is the only thing stored, in `localStorage`. There are no trackers or cookies.
- Accessibility: skip link, semantic headings, visible focus states, `prefers-reduced-motion` support and responsive layout down to small phones.
- Files:

```text
rajesh-portfolio/
├── index.html
├── README.md
└── assets/
    ├── Rajesh-Sudam-CV.pdf
    ├── favicon.svg
    ├── css/styles.css
    └── js/
        ├── content.js   ← edit this
        └── app.js       ← rendering and interactions
```
