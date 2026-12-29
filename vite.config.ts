import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Serves static Next.js export index.html routes under /amar-nirbachon/ during `vite dev`.
 */
function amarNirbachonStaticPlugin(): Plugin {
  return {
    name: 'amar-nirbachon-static',
    configureServer(server) {
      server.middlewares.use((req: { url?: string }, _res: unknown, next: () => void) => {
        const rawUrl = req.url?.split('?')[0] ?? '';
        if (rawUrl === '/amar-nirbachon' || rawUrl.startsWith('/amar-nirbachon/')) {
          const lastSegment = rawUrl.replace(/\/$/, '').split('/').pop() ?? '';
          if (!lastSegment.includes('.')) {
            const cleanPath = rawUrl.replace(/\/$/, '');
            req.url = `${cleanPath}/index.html`;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), amarNirbachonStaticPlugin()],
});
