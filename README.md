# Rezic download page

Static site for <https://rezic.vercel.app> (or your own domain). It lists one
Android APK and the Windows installer; the binaries themselves are GitHub
Release assets, so this repository stays small.

The **Realme Buds Air 7** build is deliberately not published here. It is a
separate app package (`com.rezic.music.buds7`) and stays a private/local file.

## Layout

| File | Purpose |
| --- | --- |
| `index.html` | the page |
| `landing.css` | styling |
| `landing.js` | renders the two download cards |
| `releases.json` | version, size, SHA-256 and file name of each build |
| `vercel.json` | security headers |

## Publishing a new build

1. Create a GitHub release (tag it anything) and upload the assets with the
   **exact** file names from `releases.json`:
   - `Rezic-android.apk`
   - `Rezic-windows-setup.exe`
2. Mark it as the latest release. The page links to
   `https://github.com/<owner>/<repo>/releases/latest/download/<file>`, so the
   asset names must not change between versions.
3. Update `releases.json` with the new version, byte size and SHA-256.
4. Commit and push. Vercel redeploys automatically.

## Local preview

```powershell
npx serve .
```

## Why not host the APK here

The APK is ~188 MB and the installer ~320 MB. Git repositories reject files
over 100 MB and Vercel is not a binary CDN. GitHub Releases allows up to 2 GB
per asset and is free for public repositories.
