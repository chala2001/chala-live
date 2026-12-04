# Updating content

Everything on the site comes from [`src/data/profile.js`](src/data/profile.js). Edit it, commit, push. Vercel deploys in about a minute.

| On the site | In `profile.js` |
|---|---|
| Name, title, company, one-line intro, location, links | `profile` |
| Floating badges around your photo | `chips` |
| 01 Work (jobs, then your degree) | `experience`, `education` |
| 02 Open source | `openSource` |
| 03 Writing | `writing` |
| 04 Selected projects | `projects` |
| 05 Toolkit and certifications | `toolkit`, `certifications` |
| Navigation | `navLinks` |

## Common edits

**New job.** Add an object to the top of `experience` and move `current: true` to it. `points` is optional. Keep it to one or two lines.

```js
{ role: 'DevOps Engineer', company: 'Sysco LABS', period: 'Nov 2026 — Present', location: 'Colombo', current: true },
```

**New merged PR.** Add it to the end of that repo's `prs` list (oldest first). It appears as a new branch on the git graph:

```js
{ n: 2812, title: 'What the PR does, in a few words', date: 'Dec 2026' },
```

For a PR still open, add `status: 'review'`. It is drawn as a dashed branch that has not merged yet. When it merges, delete that field. For a new repo, add a whole entry with `repo`, `stars`, `note` and `prs`.

**New article.** Add it to the top of `writing` and drop the last one. Six is enough. The "All on Medium" link covers the rest.

**New project.** Add to `projects`. Keep the description to one sentence and three or four tags. `size: 'lg'` makes it one of the two wide cards on the top row.

## Other files

- CV: `public/Chalaka_Perera_CV.pdf` (path in `profile.resume`).
- Photo: uses your GitHub avatar (`profile.photo`). Point it at a file in `public/` to change it.
- Colours: the `--accent` and other tokens at the top of `src/index.css`, one set for each theme.
- Page title and social preview text: `index.html`.
- Search palette (Ctrl K / ⌘K): built from `navLinks`, `writing` and `openSource` automatically.
