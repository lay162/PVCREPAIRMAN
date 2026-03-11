# The PVC Repair Man – Website

Landing page for **The PVC Repair Man** (Merseyside & Wirral uPVC repairs). Built with React, Vite, and Tailwind CSS. Ready to run locally and deploy to Netlify for free.

## Images required

Place these files in the **`public`** folder so the site displays correctly:

| File | Used for |
|------|----------|
| `pvcrepair-logo.jpg` | Logo in header and footer |
| `image_a98341.jpg` | Hero image and one “after” gallery image |
| `image_a9831b.jpg` | Before/after gallery |
| `image_a98300.jpg` | Before/after gallery |
| `image_a98322.jpg` | Before/after gallery |

If any image is missing, the browser will show a broken image; the rest of the site will still work.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build for production

```bash
npm run build
```

Output is in the **`dist`** folder.

Preview the production build:

```bash
npm run preview
```

## Deploy to Netlify (free)

1. Push this project to a Git repo (GitHub, GitLab, or Bitbucket).
2. Log in at [netlify.com](https://www.netlify.com) and click **Add new site** → **Import an existing project**.
3. Connect the repo. Netlify will use the repo’s **Build settings**:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. (Optional) Add a **`netlify.toml`** in the project root; this repo already includes one with these settings.
5. Deploy. Your site will be live at a `*.netlify.app` URL.

To use your own domain, set it in **Site settings** → **Domain management** in the Netlify dashboard.
