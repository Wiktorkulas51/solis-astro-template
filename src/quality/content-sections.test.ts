import fs from 'node:fs';
import path from 'node:path';
import { load } from 'cheerio';
import { describe, expect, it } from 'vitest';
import { defaultLocale, locales } from '../i18n/config';
import { routePath, type RouteId } from '../i18n/routes';

const distRoot = path.resolve('dist');
const hasBuild = fs.existsSync(distRoot);
// Why: strony o nas i usług renderują sekcje jako listę h2 + p. Kontakt i realizacje mają inny układ,
// więc sprawdzane są osobno niżej.
const baseCases: { route: RouteId; dataFile: string; sectionSelector: string }[] = [
  { route: 'about', dataFile: 'about.json', sectionSelector: '[data-page-section]' },
  { route: 'service-two', dataFile: 'services-service-two.json', sectionSelector: '[data-page-section]' },
  { route: 'service-three', dataFile: 'services-service-three.json', sectionSelector: '[data-page-section]' },
  { route: 'service-one', dataFile: 'services-service-one.json', sectionSelector: '[data-page-section]' },
];
const pageCases = locales.flatMap((locale) => baseCases.map((item) => ({ ...item, locale, path: routePath(item.route, locale) })));

function getRenderedRoute(routePathname: string): string {
  return path.join(distRoot, ...routePathname.split('/').filter(Boolean), 'index.html');
}

// Tłumaczenie może jeszcze nie istnieć, wtedy strona renderuje się z języka domyślnego.
function readLocaleJson<T>(locale: string, folder: 'pages' | 'sections', file: string): T {
  const localePath = path.resolve('src/data', locale, folder, file);
  const dataPath = fs.existsSync(localePath) ? localePath : path.resolve('src/data', defaultLocale, folder, file);
  return JSON.parse(fs.readFileSync(dataPath, 'utf8')) as T;
}

describe.skipIf(!hasBuild)('shared content sections rendered output', () => {
  it.each(pageCases)('$path preserves section order, content and layout classes', ({ path: routePathname, locale, dataFile, sectionSelector }) => {
    const outputPath = getRenderedRoute(routePathname);
    const pageData = readLocaleJson<{ sections: Array<{ heading: string; body: string }> }>(locale, 'pages', dataFile);
    const $ = load(fs.readFileSync(outputPath, 'utf8'));
    const renderedSections = $(sectionSelector);

    expect(fs.existsSync(outputPath)).toBe(true);
    expect(renderedSections).toHaveLength(pageData.sections.length);

    pageData.sections.forEach((section, index) => {
      const rendered = renderedSections.eq(index);
      expect(rendered.find('h2').text().replaceAll('\u00a0', ' ').trim()).toBe(section.heading);
      expect(rendered.find('p').text().replaceAll('\u00a0', ' ').trim()).toBe(section.body);
    });
  });
});

// Contact: the page title is in the audit section, the first section opens the form and the second closes it.
describe.skipIf(!hasBuild)('contact page rendered output', () => {
  it.each(locales)('/%s contact renders the page title and both sections around the form', (locale) => {
    const outputPath = getRenderedRoute(routePath('contact', locale));
    const pageData = readLocaleJson<{ title: string; sections: Array<{ heading: string; body: string }> }>(locale, 'pages', 'contact.json');
    const $ = load(fs.readFileSync(outputPath, 'utf8'));

    expect(fs.existsSync(outputPath)).toBe(true);
    const clean = (text: string) => text.replaceAll('\u00a0', ' ').trim();
    expect(clean($('[data-sl-audit] h1').text())).toBe(pageData.title);
    const paragraphs = $('[data-sl-form] p').toArray().map((item) => clean($(item).text()));
    expect(clean($('[data-sl-form] h3').text())).toBe(pageData.sections[0].heading);
    expect(paragraphs).toContain(pageData.sections[0].body);
    expect(paragraphs).toContain(`${pageData.sections[1].heading}. ${pageData.sections[1].body}`);
  });
});

// Work: projects come from sections/projects.json, their descriptions from pages/work.json in the same order.
describe.skipIf(!hasBuild)('work page rendered output', () => {
  it.each(locales)('/%s work renders every project with its saving and description', (locale) => {
    const outputPath = getRenderedRoute(routePath('work', locale));
    const projects = readLocaleJson<{ items: Array<{ city: string; annualSavings: string }> }>(locale, 'sections', 'projects.json');
    const pageData = readLocaleJson<{ sections: Array<{ body: string }> }>(locale, 'pages', 'work.json');
    const $ = load(fs.readFileSync(outputPath, 'utf8'));
    const cards = $('.sl-work');

    expect(fs.existsSync(outputPath)).toBe(true);
    expect(cards).toHaveLength(projects.items.length);
    projects.items.forEach((item, index) => {
      const text = cards.eq(index).text().replaceAll('\u00a0', ' ');
      expect(cards.eq(index).find('h2').text().trim()).toBe(item.city);
      expect(text).toContain(item.annualSavings.replaceAll('\u00a0', ' '));
      expect(text).toContain(pageData.sections[index].body.replaceAll('\u00a0', ' '));
    });
  });
});

const legalCases = locales.flatMap((locale) =>
  (['cookies', 'privacy-policy', 'terms'] as const).map((route) => ({ locale, route, path: routePath(route, locale) })),
);

describe.skipIf(!hasBuild)('legal documents rendered output', () => {
  it.each(legalCases)('$path renders every section with company data filled in', ({ path: routePathname, locale, route }) => {
    const pageData = JSON.parse(fs.readFileSync(path.resolve('src/data', locale, 'pages', `${route}.json`), 'utf8')) as { body: string };
    const html = fs.readFileSync(getRenderedRoute(routePathname), 'utf8');
    const $ = load(html);
    const headings = pageData.body.split('\n').filter((line) => line.startsWith('## '));

    expect($('.legal-body h2')).toHaveLength(headings.length);
    expect(html).not.toMatch(/\{\{[A-Z_]+\}\}/);
    expect($('main nav a[aria-current="page"]')).toHaveLength(1);
  });
});

describe.skipIf(!hasBuild)('error pages', () => {
  it.each(locales)('/%s has its own 404 page in its language', (locale) => {
    const file = path.join(distRoot, locale === defaultLocale ? '' : locale, '404.html');
    const $ = load(fs.readFileSync(file, 'utf8'));
    expect($('html').attr('lang')).toBe(locale);
    expect($('meta[name="robots"]').attr('content')).toContain('noindex');
    expect($('main a[href$="' + routePath('home', locale) + '"]').length).toBeGreaterThan(0);
  });
});
