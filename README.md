# LocalKit

Free online tools. Private. Simple. Fast.

LocalKit is a static, multi-page Vite site built with HTML, CSS, and vanilla JavaScript modules. PDF files, images, and QR content are processed locally in the visitor's browser with `pdf-lib` and `qrcode`. There is no account, backend, database, or file upload.

## Windows 11: install and run

1. Install the current Node.js LTS release from [nodejs.org](https://nodejs.org/) (npm is included).
2. Open PowerShell in the LocalKit project folder.
3. Install dependencies:

   ```powershell
   npm install
   ```

4. Start the local development server:

   ```powershell
   npm run dev
   ```

5. Open the local URL printed by Vite, usually `http://localhost:5173/`.

Use `Ctrl+C` in PowerShell to stop the server. To check a production build locally, run `npm run build` then `npm run preview`.

If PowerShell says `npm` is not recognized, Node.js may be installed but its folder is missing from this terminal's `PATH`. On a standard Windows installation, run the commands with the explicit launcher instead, for example `& 'C:\Program Files\nodejs\npm.cmd' install` and `& 'C:\Program Files\nodejs\npm.cmd' run dev`.

## Scripts

- `npm run dev` — start Vite's development server
- `npm run build` — create the static production site in `dist/`
- `npm run preview` — serve the production build locally
- `npm test` — run core utility tests with Node's built-in test runner

## GitHub Pages deployment

1. Push the project to a GitHub repository.
2. In repository **Settings → Pages**, choose **GitHub Actions** as the build and deployment source.
3. The included workflow installs locked dependencies, builds the site, and deploys `dist/` through GitHub Actions.
4. The workflow derives the project path and `https://ACCOUNT.github.io` site origin automatically. Set the repository Actions variables `VITE_BASE_PATH` and `VITE_SITE_URL` only if you use a custom domain or need to override the defaults.
5. The build writes correct canonical URLs, `robots.txt`, and `sitemap.xml` using those values. Do not publish a build that still contains `YOUR-DOMAIN.example`.

GitHub Pages serves static files. The provided pages are independent HTML entry points, so tool URLs are direct-loadable when hosted with trailing slashes.

## Google Search indexing

After the first successful deployment, add the final GitHub Pages URL as a URL-prefix property in [Google Search Console](https://search.google.com/search-console). Verify ownership using a method Google offers for that property. If you use its HTML-file method, put the exact verification file in `public/` and push it so GitHub Pages serves it at the site root. Then submit `https://ACCOUNT.github.io/REPOSITORY/sitemap.xml` in Search Console's Sitemaps section, replacing the account and repository with the actual values. A sitemap helps Google discover pages but does not guarantee or control when they are indexed.

## Privacy and practical limits

The app has no upload, external font, or analytics code. PDF/image bytes and QR input are handled by browser code. The host serving the static site can still see ordinary web requests and may keep server logs. Image conversion limits each image to 40 MB and PDF merging limits each input PDF to 100 MB to reduce browser memory pressure; available memory varies by device.

## SEO and site ownership

Each page has its own title and description, Open Graph tags, canonical URL, and semantic page content. The homepage includes WebSite structured data. The production build generates `robots.txt` and `sitemap.xml` for the configured deployment URL. The Contact page intentionally contains no invented email address: configure a real contact route or repository link before publication.
