import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createServer } from 'vite';
import { mkdir } from 'node:fs/promises';

const server = await createServer({
  mode: 'production',
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { render } = await server.ssrLoadModule('/src/entry-server.tsx');
  const { SERVICE_PAGES } = await server.ssrLoadModule('/src/data/servicePages.ts');
  const htmlPath = resolve('dist/index.html');
  const html = await readFile(htmlPath, 'utf8');
  const rootElement = '<div id="root"></div>';
  const routes = ['/', ...SERVICE_PAGES.map((service) => `/services/${service.slug}/`)];

  for (const pathname of routes) {
    const prerenderedApp = render(pathname);
    if (!html.includes(rootElement)) throw new Error('Could not find the app root in dist/index.html');
    if (!prerenderedApp.trim()) throw new Error(`Server rendering produced empty app markup for ${pathname}`);

    let routeHtml = html.replace(rootElement, `<div id="root">${prerenderedApp}</div>`);

    if (pathname !== '/') {
      const service = SERVICE_PAGES.find((item) => `/services/${item.slug}/` === pathname);
      if (!service) throw new Error(`Missing service data for ${pathname}`);
      const url = `https://www.eofitsolution.com${pathname}`;
      routeHtml = routeHtml
        .replace(/<title>.*?<\/title>/, `<title>${service.metaTitle}</title>`)
        .replace(/<meta\s+name="description"\s+content="[^"]*"[\s]*\/>/, `<meta\n      name="description"\n      content="${service.metaDescription}"\n    />`)
        .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)
        .replace(/<meta\s+property="og:url"\s+content="[^"]*"[\s]*\/>/, `<meta property="og:url" content="${url}" />`)
        .replace(/<meta\s+property="og:title"\s+content="[^"]*"[\s]*\/>/, `<meta property="og:title" content="${service.metaTitle}" />`)
        .replace(/<meta\s+property="og:description"\s+content="[^"]*"[\s]*\/>/, `<meta property="og:description" content="${service.metaDescription}" />`)
        .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"[\s]*\/>/, `<meta\n      name="twitter:title"\n      content="${service.metaTitle}"\n    />`)
        .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"[\s]*\/>/, `<meta\n      name="twitter:description"\n      content="${service.metaDescription}"\n    />`);
    }

    if (pathname === '/') {
      await writeFile(htmlPath, routeHtml, 'utf8');
    } else {
      const service = SERVICE_PAGES.find((item) => `/services/${item.slug}/` === pathname);
      const outputDir = resolve(`dist/services/${service.slug}`);
      await mkdir(outputDir, { recursive: true });
      await writeFile(resolve(outputDir, 'index.html'), routeHtml, 'utf8');
    }
  }
} finally {
  await server.close();
}

console.log('Prerendered the app into dist/index.html');
