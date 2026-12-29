# Audira — Marketing Website

Modern, responsive landing page for **Audira**, a Flutter-based Android music app built by **Samer Nassib**.

## Quick Start

```bash
npm install
npm run dev
```

To build a production bundle:

```bash
npm run build
```

## Customizing Content

All editable content lives in one place: **`src/config/siteConfig.ts`**.

### 1. Wire up the direct Android APK download

You have two options:

- **Option A (Recommended — environment variables):**  
  Set `VITE_APK_DOWNLOAD_URL` (Android) and `VITE_WINDOWS_DOWNLOAD_URL` (Windows PC) in your `.env` file or hosting provider dashboard:
  ```env
  VITE_APK_DOWNLOAD_URL="https://github.com/samerxryan/Audira/releases/download/v1.0.0/Audira-v1.0.0+2-arm64-v8a-release.apk"
  VITE_WINDOWS_DOWNLOAD_URL="https://github.com/samerxryan/Audira-Desktop/releases/download/v0.5.0/Audira-v0.5.0-windows-x64.zip"
  ```
- **Option B (Edit config directly):**  
  Update `DEFAULT_APK_URL` / `DEFAULT_WINDOWS_URL` and their `fileName` fields in `src/config/siteConfig.ts` when publishing a new release.

### 2. Replace app screenshots

Place Android portrait screenshots in `public/assets/aistudio/` and update `screenshots` in `src/config/siteConfig.ts`. Place Windows desktop screenshots in `public/assets/aistudio/` and update `desktopScreenshots` in `src/config/siteConfig.ts`.

### 3. Update developer profile & social links

Edit `siteConfig.developer` and `siteConfig.download.repoUrl` in `src/config/siteConfig.ts`:

- `name` — Display name (`Samer Nassib`)
- `role` — Title / background subtitle
- `bio` — Array of short paragraphs
- `githubUrl` & `linkedinUrl` — Profile URLs
- `assets.developerPhoto` — Path to portrait image in `public/assets/aistudio/`

### 4. Update branding (logo & icon)

The transparent wordmark (`logo_7c52aede.png`) and A-jack icon (`icon_ce5fa4d2.png`) live in `public/assets/aistudio/` and are rendered by `src/components/BrandMark.tsx`. If you replace them with differently proportioned images, adjust the crop ratios inside `BrandMark.tsx`.

## Deploying

Because this is a static Vite + React + Tailwind site, you can deploy the built `dist/` folder anywhere:

- **GitHub Pages (Ready to use):** A workflow is already included at `.github/workflows/deploy.yml` and relative paths (`base: './'`) are configured. After pushing to GitHub, open **Settings → Pages**, set **Source** to **GitHub Actions**, and your site will build and publish automatically on every push to `main`.
- **Vercel / Netlify / Cloudflare Pages:** Connect the repo, set build command `npm run build`, and output directory `dist`.

## Notes

- Account sign-in in Audira is experimental and uses a YouTube Music browser cookie. Sessions can expire.
- Streaming, downloads, and lyrics depend on availability. Use the app in accordance with applicable terms and rights.
