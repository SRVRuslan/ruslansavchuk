import { readFile, readdir, writeFile } from 'node:fs/promises';

const embeddedDocuments = new Set(['demos/forma/index.html']);
async function htmlFiles(dir, prefix = '') {
  const files = [];
  for (const entry of await readdir(new URL(prefix, dir), { withFileTypes: true })) {
    const name = prefix + entry.name;
    if (entry.isDirectory()) files.push(...await htmlFiles(dir, name + '/'));
    else if (entry.isFile() && name.endsWith('.html')) files.push(name);
  }
  return files;
}

// Each HTML document keeps Astro's own hashes. Demo pages allow only same-origin framing.
export default function securityHeaders() {
  return {
    name: 'portfolio-security-headers',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const rules = [];
        for (const file of (await htmlFiles(dir)).sort()) {
          const html = await readFile(new URL(file, dir), 'utf8');
          const tag = html.match(/<meta\s+[^>]*http-equiv="content-security-policy"[^>]*>/i)?.[0];
          const encoded = tag?.match(/\bcontent="([^"]+)"/i)?.[1];
          if (!encoded) throw new Error(`Missing Content Security Policy: ${file}`);
          const policy = encoded.replace(/&quot;/g, '"').replace(/&#(?:39|x27);|&apos;/g, "'").replace(/&amp;/g, '&');
          const ancestors = embeddedDocuments.has(file) ? "'self'" : "'none'";
          const header = `Content-Security-Policy: ${policy.replace(/;\s*$/, '')}; frame-ancestors ${ancestors}`;
          if (header.length > 2000 || /[\r\n]/.test(header)) throw new Error(`Invalid Cloudflare CSP header: ${file}`);
          // Exact rules avoid combining different documents' script/style policies.
          const routes = new Set(['/' + file, '/' + file.replace(/index\.html$/, '')]);
          for (const route of routes) rules.push(`${route}\n  ${header}\n`);
        }
        await writeFile(new URL('_headers', dir), rules.join('\n'));
      },
    },
  };
}
