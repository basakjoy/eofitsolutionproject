import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createServer } from 'vite';

const server = await createServer({
  mode: 'production',
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { render } = await server.ssrLoadModule('/src/entry-server.tsx');
  const htmlPath = resolve('dist/index.html');
  const html = await readFile(htmlPath, 'utf8');
  const rootElement = '<div id="root"></div>';
  const prerenderedApp = render();

  if (!html.includes(rootElement)) {
    throw new Error('Could not find the app root in dist/index.html');
  }
  if (!prerenderedApp.trim()) {
    throw new Error('Server rendering produced empty app markup');
  }

  await writeFile(
    htmlPath,
    html.replace(rootElement, `<div id="root">${prerenderedApp}</div>`),
    'utf8',
  );
} finally {
  await server.close();
}

console.log('Prerendered the app into dist/index.html');
