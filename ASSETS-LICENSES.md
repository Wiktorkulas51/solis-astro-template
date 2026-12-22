# Solis, asset licenses

Every image, font and icon shipped with Solis is listed below with its source and licence. The site loads all assets from its own files: no image, font or icon is requested from an external host.

Solis Energia, its address, phone numbers, prices, subsidy amounts, reviews, projects and the 4.9 rating are fictional. Replace the copy, photos, prices and reviews with the real business details before publishing a client site.

## Photos (AI generated)

Generated for this template with the OpenAI image generator built into Codex, between October and November 2026. They do not show real customers, installations or staff. Converted to WebP (quality 85) with all metadata removed, including C2PA. The template author holds the rights to these files and grants everyone who uses this template the right to use them on websites built with Solis.

Location: `public/images/demo/` (file names are paths, not visible text).

| File | Size | Content | Used in |
| --- | --- | --- | --- |
| `solution-photovoltaics.webp` | 1122 × 1402 | solar panels on a tiled roof at sunset | solutions, solar panels page |
| `solution-heat-pump.webp` | 1122 × 1402 | heat pump outdoor unit next to a house | solutions, heat pumps page |
| `solution-energy-storage.webp` | 1448 × 1086 | home battery and inverter on a garage wall | solutions, home batteries page |
| `project-swidnik.webp` | 1448 × 1086 | house with solar panels, autumn light | projects |
| `project-lubartow.webp` | 1448 × 1086 | roof panels and a battery in an open garage | projects |
| `project-pulawy.webp` | 1448 × 1086 | heat pump next to a house with panels | projects |
| `project-naleczow.webp` | 1448 × 1086 | new heat pump at an older tiled house | projects |
| `advisor-visit.webp` | 1122 × 1402 | advisor with a roof sketch talking to a homeowner | about, questions |

AI images can contain small inaccuracies, for example in the panel layout or the pipe connections. Check them before you use them for a real installer.

### One house, one day

Location: `public/images/day/`. Generated for this template with the OpenAI image generator built into Codex on 2026-12-22, from one base photo that was itself AI generated: the same house from the same spot at different hours. The frames were aligned to each other, and the hour strips of the hero were cut from them by WebScale. No real house, person or stock photo was used. All scene files are pixel aligned (1536 × 1024, plus a 960 px wide copy with the suffix `-960` for small screens), so replace the whole set, never a single file. The author's rights and your permission are the same as for the photos above.

| File | Used in |
| --- | --- |
| `hero-hours`, `hero-hours-mobile`, `hero-hours-mobile-600` (`.avif`, `.webp`) | home hero, 18 and 11 strips cut from the photos below |
| `night`, `dawn`, `noon`, `gold`, `dusk` | sun simulator, March to November |
| `winter-night`, `winter-dusk`, `winter-day` | sun simulator, December to February |
| `noon`, `winter-day`, `night` | headers of the solar panels, heat pumps and home batteries pages |
| `dawn`, `dusk`, `night` | audit form, contact page, 404 page |

## Open Graph images

Composed by WebScale on 2026-12-22 from the home hero, with the Solis logo and the hero headline set in Familjen Grotesk. 1200 × 630, JPEG.

| File | Headline | Used in |
| --- | --- | --- |
| `public/og-image.jpg` | "Niech słońce nad dachem obniży rachunki." | Polish pages |
| `public/og-image-en.jpg` | "Let the sun cut your bills." | English pages |

## Brand

`public/assets/brand/*.svg`, `public/logo.svg`, `public/favicon.svg`, `public/favicon.ico`, `public/favicon-32x32.png` and `public/apple-touch-icon.png` are the fictional Solis logo and icons drawn for this template. Replace them with the client's own brand.

## Placeholders

`public/assets/placeholders/` holds neutral SVG and video placeholders from the base starter. They are original files with no third-party content.

## Fonts

Self-hosted through Fontsource packages, no requests to Google Fonts.

| Font | Package | Licence |
| --- | --- | --- |
| Familjen Grotesk (headings) | `@fontsource-variable/familjen-grotesk` | SIL Open Font License 1.1 |
| Golos Text (body) | `@fontsource-variable/golos-text` | SIL Open Font License 1.1 |
| Manrope | `@fontsource-variable/manrope` | SIL Open Font License 1.1 (base starter dependency, not loaded by Solis pages) |

## Icons

Interface icons in `src/components/solis/SolisIcon.astro` are drawn for this template. Base starter components use `@tabler/icons` and `@phosphor-icons/web`, both under the MIT License.

## Before publishing a client site

- [ ] Hero and other photos replaced with the client's own installations, or checked.
- [ ] Advisor photo replaced with the real team (with consent).
- [ ] Prices, subsidy amounts and program names checked against the current calls.
- [ ] Open Graph image checked.
- [ ] Favicon and logo replaced with the client's brand.
- [ ] No private client asset left in the project.

## UI components

The components in `src/components/starwind/` come from [Starwind UI](https://starwind.dev/) and are covered by the MIT License. Its copyright and license text is in `src/components/starwind/LICENSE`.

## README screenshot

`docs/screenshot.webp` is a screenshot of this template. It shows the assets listed above.
