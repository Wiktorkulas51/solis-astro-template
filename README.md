# Solis, free Astro template

**Industry:** Solar panels, heat pumps and home batteries

Solis is a website template for companies that install solar panels, heat pumps and home batteries. It is built around one house seen through one day: the hero cuts the day into hour strips, and the simulator below relights the same photo for the chosen month and hour while it shows production, household use and surplus. A subsidy guide draws every step as long as it takes, service pages compare cost, time, subsidy and payback, and projects are sized by the yearly saving. Sun yellow, night blue and edge-to-edge photos with Familjen Grotesk headings give the website a bright, confident character.

[![Solis homepage](docs/screenshot.webp)](https://webscale.pl/preview/solis/)

- **Live preview:** https://webscale.pl/preview/solis/
- **Template page:** https://webscale.pl/en/astro-templates/solis/

Built with Astro, Tailwind CSS v4 and TypeScript. English is served at `/` and Polish at `/pl/`.

## What is included

- Hero with one house photographed from dawn to night, cut into hour strips
- Sun simulator: month and hour change the light on the photo, the sun position, production, household use and surplus
- Three solutions with key figures
- Subsidy guide on a time axis, step by step, with who acts, how long it takes and the amount
- Three service pages: solar panels, heat pumps, home batteries, each with a table of cost, time, subsidy and payback in years
- Projects with power and yearly saving
- Client reviews with a rating, to be replaced with genuine testimonials
- FAQ with native disclosure widgets
- Audit booking form with local validation
- About, contact, legal and 404 pages
- Polish and English versions
- Desktop, tablet and mobile layouts, keyboard support and reduced motion

## Run it in 3 steps

You need Node.js 22.12 or newer.

1. Download the ZIP from the **Code** menu, or clone the repository, and open the folder in a terminal.
2. Install the dependencies:

   ```bash
   npm ci
   ```

3. Start the local server and open the address shown in the terminal:

   ```bash
   npm run dev
   ```

`npm run build` writes the finished website to `dist/`. See [DEPLOYMENT.md](DEPLOYMENT.md) for hosting.

## Where to change the content

| What | Where |
| --- | --- |
| Company name, address, phone, e-mail | `src/data/<locale>/global/company.json` |
| Page titles and descriptions | `src/data/<locale>/global/seo.json` |
| Menu and footer | `src/data/<locale>/navigation/` |
| Homepage sections | `src/data/<locale>/sections/` |
| Subpages | `src/data/<locale>/pages/` |
| Photos | `public/images/` |
| Colors and fonts | `src/styles/`, start with `themes.css` and `tailwind-theme.css` |
| Website address and languages | `site.config.mjs` |

`<locale>` is `en` or `pl`. More details are in [CUSTOMIZATION.md](CUSTOMIZATION.md) and [CONTENT-GUIDE.md](CONTENT-GUIDE.md). If you work with an AI coding tool, start with [AI-QUICKSTART.md](AI-QUICKSTART.md).

The contact form does not send messages until you set `endpoint` in `src/data/<locale>/global/form-messages.json`.

## Replace before publishing

Everything in this template is fictional and must be replaced or verified before publication:

- Company name, address, phone number, e-mail address and social media links.
- Reviews, numbers, prices, team names and qualifications.
- Subsidy programs, conditions and amounts. Check that they are current.
- Photographs. They are AI generated and show fictional people and places.
- Privacy policy, terms and cookie policy. Have a lawyer prepare or review them.

## Checks

```bash
npm run ai:check
npm run build
```

## License

Solis is free for personal and commercial websites, including websites for your clients. You may not sell the template itself. See [LICENSE.md](LICENSE.md) for the full terms and [ASSETS-LICENSES.md](ASSETS-LICENSES.md) for images, fonts and icons.

The footer contains a link to [WebScale](https://webscale.pl/). We would appreciate it if you kept it, but you may remove it.
