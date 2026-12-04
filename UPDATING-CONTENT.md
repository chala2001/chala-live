# Updating content

Everything on the site comes from [`src/data/profile.js`](src/data/profile.js). Edit it, commit, push. Vercel deploys in about a minute.

| On the site | In `profile.js` |
|---|---|
| Name, title, company, one-line intro, location, links | `profile` |
| The "Now" card beside your name | `now` |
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

**New merged PR.** Add the number to that repo's `prs` list. For a new repo, add a row:

```js
{ repo: 'org/name', project: 'Name', stars: '12k', note: 'One line on what you changed.', prs: [1234], status: 'merged' },
```

Use `status: 'review'` for a PR that is still open. Its tags show dashed, marked "in review".

**New article.** Add it to the top of `writing` and drop the last one. Six is enough. The "All on Medium" link covers the rest.

**New project.** Add to `projects`. Keep the description to one sentence and three or four tags.

## Other files

- CV: `public/Chalaka_Perera_CV.pdf` (path in `profile.resume`).
- Photo: uses your GitHub avatar (`profile.photo`). Point it at a file in `public/` to change it.
- Colours: the `--accent` and other tokens at the top of `src/index.css`, one set for each theme.
- Page title and social preview text: `index.html`.
