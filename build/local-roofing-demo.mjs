import { readFile, realpath, stat } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// Read the actual sibling project during development; never include it in a build.
export default function localProjectDemos(root) {
  const mounts = root ? [['/__demo/roofing', root]] : [
    ['/__demo/roofing', fileURLToPath(new URL('../../roofing/', import.meta.url))],
    ['/__demo/photo', fileURLToPath(new URL('../../photo/', import.meta.url))],
  ];
  const types = {
    '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml',
    '.webp': 'image/webp', '.avif': 'image/avif', '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg', '.png': 'image/png', '.ico': 'image/x-icon',
    '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8',
  };
  return {
    name: 'local-project-demos',
    apply: 'serve',
    configureServer(server) {
      for (const [mountPath, root] of mounts) server.middlewares.use(mountPath, async (request, response) => {
        const notFound = () => { response.statusCode = 404; response.end('Demo file not found'); };
        if (!['GET', 'HEAD'].includes(request.method)) return notFound();
        try {
          const pathname = decodeURIComponent((request.url || '/').split('?')[0]);
          if (pathname.split('/').some(part => part.startsWith('.'))) return notFound();
          const target = resolve(root, `.${pathname.endsWith('/') ? `${pathname}index.html` : pathname}`);
          const actualRoot = await realpath(root);
          const actual = await realpath(target);
          if (!actual.startsWith(actualRoot + sep) || !(await stat(actual)).isFile()) return notFound();
          const extension = actual.slice(actual.lastIndexOf('.')).toLowerCase();
          if (!Object.hasOwn(types, extension)) return notFound();
          response.setHeader('Content-Type', types[extension]);
          response.setHeader('Cache-Control', 'no-store');
          response.setHeader('X-Content-Type-Options', 'nosniff');
          const content = await readFile(actual);
          response.end(request.method === 'HEAD' ? undefined : content);
        } catch {
          notFound();
        }
      });
    },
  };
}
