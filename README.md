# applefell.github.io

Static site built with [Astro](https://astro.build). Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev      # local preview at http://localhost:4321
npm run check    # type and content-schema checks
npm run build    # output in dist/
```

## Editing

- **New post:** add `src/content/blog/my-post.md`. The file name becomes the address.

  ```yaml
  ---
  title: "My post"
  description: "One line for the post list and RSS."
  pubDate: 2026-12-08
  tags: ["vrchat"]   # optional; each tag gets its own page
  draft: false       # true hides it everywhere
  ---
  ```

- **New project:** add a file to `src/content/projects/` (`title`, `description`, `year`, and
  optionally `tags`, `repoUrl`, `liveUrl`, `featured`).
- **New photo:** see [Photos](#photos) below.
- **Social links, nav, site title:** `src/consts.ts`.
- **Colors and layout:** `src/styles/global.css`.

`public/` is copied as-is. It holds the two class-assignment sites and small redirect pages so the
old `.html` addresses still work.

## Photos

Each photo is an image file plus a small Markdown file.

1. Put the image in `src/assets/photos/film/` or `src/assets/photos/digital/`.
2. Add a Markdown file to `src/content/photos/`, for example `src/content/photos/night-train.md`:

   ```yaml
   ---
   title: "Night train"
   image: ../../assets/photos/film/night-train.jpg
   alt: "A lit train car at an empty platform"   # describes the picture for screen readers
   medium: film                                  # film or digital; picks the section
   date: 2026-11-20                              # optional
   camera: "Pentax K1000"                        # optional
   filmStock: "Portra 400"                       # optional
   caption: "Last one of the night."             # optional
   ---
   ```

The folder is only for tidiness; `medium` decides where a photo shows up. Photos are listed newest
first, and ones without a `date` come last, ordered by title.

The site serves resized copies, but the original file is still committed to the repository. Remove
location data from a photo before adding it if you don't want that published.

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml`. The repository needs
**Settings → Pages → Build and deployment → Source** set to **GitHub Actions**.
