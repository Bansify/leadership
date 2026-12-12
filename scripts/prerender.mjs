/**
 * Emits seven static HTML files, one per route, so every page carries its own title,
 * description, OpenGraph/Twitter social card, canonical URL, and Schema.org JSON-LD graph
 * in the served HTML - crawlers and social link previews never have to wait for JavaScript.
 *
 * Canonical form is the trailing-slash URL that matches the emitted file:
 * https://leadership.bansify.com/founder/
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const SITE_URL = 'https://leadership.bansify.com';
const ORG_URL = 'https://bansify.com';
const root = process.cwd();
const rootMarker = '<div id="root"></div>';

const escapeAttr = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const toAbsoluteUrl = (path) =>
  path.startsWith('http') ? path : `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`;

function buildOverviewGraph(people, logoPath, browserIconPath) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${ORG_URL}/#organization`,
        name: 'Bansify',
        url: ORG_URL,
        logo: toAbsoluteUrl(logoPath),
        sameAs: ['https://github.com/Bansify'],
        founder: {
          '@type': 'Person',
          name: 'Pawan Kumar Meena',
          url: `${SITE_URL}/founder/`,
        },
        member: people.map((person) => ({
          '@type': 'Person',
          name: person.name,
          jobTitle: person.role,
          url: `${SITE_URL}/${person.slug}/`,
        })),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'Bansify Leadership',
        url: `${SITE_URL}/`,
        publisher: { '@id': `${ORG_URL}/#organization` },
      },
      {
        '@type': 'SoftwareApplication',
        name: 'Bansify Browser',
        applicationCategory: 'BrowserApplication',
        operatingSystem: 'All',
        image: toAbsoluteUrl(browserIconPath),
        description:
          'Dual-engine Firefox and Chrome browser with extensions, developer tools, cloud sync, inbuilt file manager, notes, custom email inbox, Drive with free storage offer, and accounts management.',
        creator: {
          '@type': 'Person',
          name: 'Pawan Kumar Meena',
          url: `${SITE_URL}/founder/`,
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'ItemList',
        name: 'Bansify Leadership Portfolios',
        numberOfItems: people.length,
        itemListElement: people.map((person, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: `${person.name} - ${person.role}`,
          url: `${SITE_URL}/${person.slug}/`,
        })),
      },
    ],
  };
}

function buildPersonGraph(person, canonical, logoPath) {
  const sameAs = (person.socials || [])
    .map((item) => item.url)
    .filter((url) => typeof url === 'string' && url.length > 0);
  const imageUrl = person.portraits?.hero
    ? toAbsoluteUrl(person.portraits.hero)
    : toAbsoluteUrl(logoPath);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${canonical}#profilepage`,
        url: canonical,
        name: `${person.name} - ${person.role} | Bansify`,
        mainEntity: { '@id': `${canonical}#person` },
        isPartOf: {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          name: 'Bansify Leadership',
          url: `${SITE_URL}/`,
        },
      },
      {
        '@type': 'Person',
        '@id': `${canonical}#person`,
        name: person.name,
        alternateName: person.handle,
        jobTitle: person.role,
        description: person.overviewTeaser,
        url: canonical,
        image: imageUrl,
        homeLocation: {
          '@type': 'Place',
          name: person.location,
        },
        knowsAbout: person.technologies.slice(0, 10),
        ...(sameAs.length > 0 ? { sameAs } : {}),
        worksFor: {
          '@type': 'Organization',
          '@id': `${ORG_URL}/#organization`,
          name: 'Bansify',
          url: ORG_URL,
          logo: toAbsoluteUrl(logoPath),
          sameAs: ['https://github.com/Bansify'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Bansify Leadership',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: person.name,
            item: canonical,
          },
        ],
      },
    ],
  };
}

function rewriteHead(document, route) {
  let out = document;

  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(route.title)}</title>`);
  out = out.replace(
    /<meta name="description" content="[\s\S]*?" \/>/,
    `<meta name="description" content="${escapeAttr(route.description)}" />`,
  );
  out = out.replace(
    /<meta name="robots" content="[\s\S]*?" \/>/,
    `<meta name="robots" content="${route.robots}" />`,
  );
  out = out.replace(
    /<link rel="canonical" href="[\s\S]*?" \/>/,
    `<link rel="canonical" href="${route.canonical}" />`,
  );
  out = out.replace(
    /<meta property="og:type" content="[\s\S]*?" \/>/,
    `<meta property="og:type" content="${route.ogType}" />`,
  );
  out = out.replace(
    /<meta property="og:url" content="[\s\S]*?" \/>/,
    `<meta property="og:url" content="${route.canonical}" />`,
  );
  out = out.replace(
    /<meta property="og:title" content="[\s\S]*?" \/>/,
    `<meta property="og:title" content="${escapeAttr(route.title)}" />`,
  );
  out = out.replace(
    /<meta property="og:description" content="[\s\S]*?" \/>/,
    `<meta property="og:description" content="${escapeAttr(route.description)}" />`,
  );
  out = out.replace(
    /<meta property="og:image" content="[\s\S]*?" \/>/,
    `<meta property="og:image" content="${escapeAttr(route.ogImage)}" />`,
  );
  out = out.replace(
    /<meta property="og:image:alt" content="[\s\S]*?" \/>/,
    `<meta property="og:image:alt" content="${escapeAttr(route.ogImageAlt)}" />`,
  );
  out = out.replace(
    /<meta name="twitter:title" content="[\s\S]*?" \/>/,
    `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`,
  );
  out = out.replace(
    /<meta name="twitter:description" content="[\s\S]*?" \/>/,
    `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`,
  );
  out = out.replace(
    /<meta name="twitter:image" content="[\s\S]*?" \/>/,
    `<meta name="twitter:image" content="${escapeAttr(route.ogImage)}" />`,
  );
  out = out.replace(
    /<meta name="twitter:image:alt" content="[\s\S]*?" \/>/,
    `<meta name="twitter:image:alt" content="${escapeAttr(route.ogImageAlt)}" />`,
  );

  out = out.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/,
    `<script type="application/ld+json">${JSON.stringify(route.jsonLd)}</script>\n    `,
  );

  return out;
}

const vite = await createServer({
  configFile: resolve(root, 'vite.config.ts'),
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false },
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx');
  const { PEOPLE, BANSIFY_LOGO, BANSIFY_BROWSER_ICON } = await vite.ssrLoadModule(
    '/src/data/profileData.ts',
  );
  const shell = await readFile(resolve(root, 'dist/index.html'), 'utf8');

  if (!shell.includes(rootMarker)) {
    throw new Error('Expected an empty #root element in the Vite build output.');
  }

  const routes = [
    {
      dir: '',
      canonical: `${SITE_URL}/`,
      title: 'Bansify Leadership - Builders of Bansify Browser & Cloud',
      description:
        "Meet the six builders behind Bansify Browser, Account, Mail, Drive, Notes, and AI. Explore our dual-engine browser and every leader's portfolio.",
      robots: 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1',
      ogType: 'website',
      ogImage: toAbsoluteUrl(BANSIFY_BROWSER_ICON),
      ogImageAlt: 'Bansify Browser - Dual-engine consumer cloud workspace',
      jsonLd: buildOverviewGraph(PEOPLE, BANSIFY_LOGO, BANSIFY_BROWSER_ICON),
    },
    ...PEOPLE.map((person) => {
      const canonical = `${SITE_URL}/${person.slug}/`;
      const ogImage = person.portraits?.hero
        ? toAbsoluteUrl(person.portraits.hero)
        : toAbsoluteUrl(BANSIFY_LOGO);
      return {
        dir: person.slug,
        canonical,
        title: `${person.name} - ${person.shortRole} | Bansify`,
        description: `Explore ${person.name}'s portfolio (${person.role} at Bansify). Discover projects, skills, journey, education, and ways to collaborate.`,
        robots: 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1',
        ogType: 'profile',
        ogImage,
        ogImageAlt: person.portraits?.heroAlt || `${person.name} - ${person.role} at Bansify`,
        jsonLd: buildPersonGraph(person, canonical, BANSIFY_LOGO),
      };
    }),
  ];

  for (const route of routes) {
    globalThis.__ROUTE_SLUG__ = route.dir;
    const markup = renderToString(createElement(App));
    globalThis.__ROUTE_SLUG__ = undefined;

    const document = rewriteHead(shell, route).replace(
      rootMarker,
      `<div id="root">${markup}</div>`,
    );

    const target = resolve(root, 'dist', route.dir, 'index.html');
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, document);
    console.log(
      `Prerendered ${route.dir ? `/${route.dir}/` : '/'} → ${target.replace(root + '/', '')}`,
    );
  }

  // Guardrail check preserved
  const overview = await readFile(resolve(root, 'dist/index.html'), 'utf8');
  const wrongPair = new RegExp('yuvk' + 'esh[^.]{0,40}' + 'ceo', 'i');
  if (wrongPair.test(overview)) {
    throw new Error('The overview still pairs the engineering lead with the chief executive title.');
  }

  console.log(`Structured data graphs generated for ${routes.length} routes.`);
} finally {
  await vite.close();
}
