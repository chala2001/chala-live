# Updating content

Everything on the site comes from [`src/data/profile.js`](src/data/profile.js). Edit it, commit, push. Vercel deploys in about a minute.

| On the site | In `profile.js` |
|---|---|
| Name, title, company, intro line, location, links, photo | `profile` |
| 01 Work (jobs, then your degree) | `experience`, `education` |
| 02 Open source | `openSource` |
| 03 Writing | `writing` |
| 04 Projects | `projects` |
| 05 Toolkit | `toolkit` |
| Navigation | `navLinks` |

## Common edits

**New job.** Add an object to the top of `experience` and move `current: true` to it. `points` is optional; keep it to one or two lines.

```js
{ role: 'DevOps Engineer', company: 'Sysco LABS', period: 'Nov 2026 — Present', location: 'Colombo', current: true },
```

**New merged PR.** Add it to the end of that repo's `prs` list (oldest first). It appears as a new branch on that repo's graph:

```js
{ n: 2812, title: 'What the PR does, in a few words', date: 'Dec 2026' },
```

For a PR still open, add `status: 'review'` (drawn as a dashed amber branch). Delete that field once it merges. For a new repo, add a whole entry with `repo`, `stars`, `note` and `prs`.

**New article.** Add it to the top of `writing` and drop the last one. Six fill the grid. A title written as `Lead: subtitle` shows the lead large and the subtitle small.

**New project.** Add to `projects`. One-sentence description, three or four tags.

## Other files

- CV: `public/Chalaka_Perera_CV.pdf` (path in `profile.resume`).
- Type sizes and colours: the tokens at the top of `src/index.css`.
- Page title and social preview text: `index.html`.
- Search palette (Ctrl K / ⌘K): built automatically from `navLinks`, `writing` and `openSource`.
