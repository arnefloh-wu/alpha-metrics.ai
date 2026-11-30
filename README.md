# alpha-metrics.ai

Website of alpha-metrics.ai, an independent research and AI practice in Vienna:
market research, AI advertising, AI consulting and AI training for businesses
worldwide. Live at [alpha-metrics.ai](https://alpha-metrics.ai).

The site is static: plain HTML, CSS and JavaScript, no build step, no dependencies.

## Structure

| Path | What it is |
|---|---|
| `index.html` | Homepage: four service links, about and general contact |
| `market-research.html` | Market research, quote form, methodology, showcase and standards |
| `assets/video/` | Self-hosted brand funnel introduction (MP4), poster and English WebVTT captions; the market research page includes a text transcript |
| `ai-advertising.html`, `ai-consulting.html`, `ai-training.html` | Dedicated service pages, each with its own quote form |
| `css/site.css` | Styles, with validated light and dark colour tokens |
| `js/charts.js` | The showcase charts (plain DOM, tooltips, table views) |
| `js/data.js` | Figures for the charts. **Generated**, do not edit by hand |
| `js/site.js` | Menu, theme toggle, scroll reveal, contact form |
| `js/analytics.js` | Optional Google Analytics 4, loaded only after consent; Measurement ID `G-6NKCMKW89Y` in `GA_ID` |
| `js/ad-measurement.js` | The consent panel (one choice for Google Analytics and the ChatGPT Ads pixel) and the OpenAI Measurement Pixel |
| `js/theme-init.js` | Restores the saved theme before first paint |
| `showcase/dashboard.html` | Demo dashboard, German interface. **Generated** |
| `impressum.html`, `datenschutz.html` | Legal pages (release review required, see below) |
| `logo.html` | Logo downloads: every version as SVG and PNG, and the whole kit as a ZIP |
| `assets/logo/` | The logo: a dark-blue tile with a white alpha next to the wordmark (`alpha-metrics-logo.svg`, `-logo-dark.svg`), the same with the tagline underneath the wordmark (`alpha-metrics-logo-tagline.svg`, `-logo-tagline-dark.svg`), the tile alone (`-mark.svg`, `-mark-dark.svg`), the wordmark alone in dark blue, light blue, white and one colour, plus a lockup with the line "Where science meets business". **Generated** |
| `brand/alpha-metrics-brand/` | Claude skill with the brand: logo files, colours, fonts, chart style, voice, and helpers for Word, PowerPoint, charts and HTML. `brand/alpha-metrics-brand.skill` is the packaged version to install in Claude |
| `tools/` | Scripts that regenerate `js/data.js`, the demo dashboard and the logo files (`make_logo.py`, then `make_logo_kit.py` for the PNG exports and the download ZIP on `logo.html`) |
| `CNAME`, `.nojekyll`, `robots.txt`, `sitemap.xml`, `404.html` | Hosting files |

## AI advertising research

The homepage includes an independent AI advertising effectiveness service. The reusable aggregate-reporting research toolkit is documented in [`tools/ad-research/README.md`](tools/ad-research/README.md). Its example is entirely synthetic; never commit real client exports or unpublished campaign information to this public repository.

## The showcase is synthetic

The showcase case study uses **ZINTO, a fictional brand, and synthetic data**. The
figures were generated and then analysed with the same pipeline that is used for real
studies, so the page can show the whole workflow without exposing a client. Every
chart is labelled accordingly. Do not replace these figures with real client results
without the client's written permission.

To regenerate the figures, run the case-study builder of the research pipeline, then:

```
python3 tools/make_data.py <builder output folder>
python3 tools/make_demo_dashboard.py <builder output folder>
```

Both scripts stop with an error if an expected figure or phrase is missing, instead of
publishing something half right.

## Design notes

- **Charts.** Emphasis charts use one accent against neutral grey. Ordered categories
  (funnel stages, age bands) use a one-hue ramp. All ramps were checked with the
  data-visualisation palette validator in light and dark mode, and text and mark
  contrast was computed, not judged by eye. Every chart has a table view.
- **Privacy by construction.** No advertising SDK is loaded without affirmative visitor consent. The homepage supports optional OpenAI advertising measurement and a separate withdrawal control. Form.taxi remains independent of advertising consent. System fonts are used throughout. See `tools/ad-research/measurement.md` before deployment.
- **Accessibility.** Skip link, semantic headings, keyboard-focusable chart marks with
  the same tooltip as hover, reduced-motion support, light and dark themes.

## Hosting (GitHub Pages)

1. Repository **Settings, Pages**: deploy from branch `main`, folder `/ (root)`.
2. The `CNAME` file keeps the custom domain `alpha-metrics.ai`. Tick *Enforce HTTPS*.
3. DNS at the domain provider:
   - Apex `alpha-metrics.ai`: four `A` records `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153`.
   - `www`: a `CNAME` record pointing to `arnefloh-wu.github.io`.

## Before the site is promoted

- Review and complete the advertising measurement privacy disclosure and verify SDK behavior, consent withdrawal and event delivery before enabling tracking in production.

- Business details and visitor-facing privacy wording are complete. Review the legal pages and confirm the remaining provider arrangements before activation, as listed in `tools/ad-research/measurement.md`. Retain evidence of contractual arrangements in private company records, not in this public repository.
- Read the six rules in the Standards section and confirm that they describe how the
  company actually works. They are promises to clients.
