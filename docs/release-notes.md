# FORM v1.0.0 release candidate

- Nine static routes for Home, Projects, five project details, About, and Contact.
- Editorial layouts with responsive imagery, keyboard-accessible filtering, and mobile navigation that falls back to native links.
- Fictional studio details, native contact actions, and a locally rendered, credited Paris map.
- Chromium and WebKit verification, a portfolio gallery, a browser walkthrough, and a manual GitHub Pages deployment workflow. [Quality audit](quality-audit.md)

## Repository metadata

### Description

Editorial architecture portfolio built with semantic HTML, native CSS, and progressively enhanced JavaScript.

### Topics

`frontend`, `portfolio`, `semantic-html`, `css-grid`, `vanilla-javascript`, `progressive-enhancement`, `accessibility`, `playwright`, `github-pages`

### Release title

FORM v1.0.0

## Portfolio media

The captures use the running static site under a repository subpath. Desktop stills are Chromium at 1332 × 750 CSS pixels. Mobile stills are WebKit at 390 × 844 CSS pixels and DPR 2, exported at CSS resolution. The 26-second silent MP4 records actual Chromium interactions in desktop and mobile viewports. Its mobile section sits on an editorial title panel. The cover, video thumbnail, and social preview use crops or framing of those site captures.

[README cover](media/readme-cover.webp) · [Browser recording](media/form-walkthrough.mp4?raw=true) · [Interface screenshots](../README.md#interface) · [Social preview JPG](media/social-preview.jpg)

The social image is 1280 × 640 for the repository’s **Settings → Social preview**. [GitHub social preview guidance](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview)

## Publishing after approval

1. Confirm Pages availability, public distribution rights for the assets, and the intended hostname.
2. Select **GitHub Actions** as the Pages source. From the default branch, run **Verify site and publish Pages** with **Publish** selected. The workflow verifies the site before uploading `public/`.
3. Smoke-test direct routes, images, filtering, and contact targets at the published URL. Add canonical metadata and a sitemap when the permanent hostname is settled.
4. Apply the suggested metadata and create the `v1.0.0` tag and release after approval.

The candidate has no verified live URL. Publication and repository settings remain for the repository owner. [Workflow configuration](../.github/workflows/site.yml) · [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
