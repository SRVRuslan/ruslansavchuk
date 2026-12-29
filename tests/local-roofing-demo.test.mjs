import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, symlink, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import localRoofingDemo from '../build/local-roofing-demo.mjs';

async function fixture(t) {
  const directory = await mkdtemp(join(tmpdir(), 'roofing-preview-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const root = join(directory, 'demo');
  await mkdir(join(root, 'assets'), { recursive: true });
  await writeFile(join(root, 'index.html'), '<h1>Local roofing demo</h1>');
  await writeFile(join(root, 'assets', 'style.css'), 'body { color: black; }');
  await writeFile(join(root, '.env'), 'PRIVATE_VALUE=secret');
  await writeFile(join(directory, 'outside.txt'), 'outside secret');
  await symlink(join(directory, 'outside.txt'), join(root, 'assets', 'escape.txt'));
  let middleware;
  localRoofingDemo(root).configureServer({ middlewares: { use(path, handler) {
    assert.equal(path, '/__demo/roofing');
    middleware = handler;
  } } });
  return async (url, method = 'GET') => {
    const result = { statusCode: 200, headers: {}, body: '' };
    await middleware({ url, method }, {
      get statusCode() { return result.statusCode; },
      set statusCode(value) { result.statusCode = value; },
      setHeader(name, value) { result.headers[name] = value; },
      end(content) { result.body = content?.toString() || ''; },
    });
    return result;
  };
}

test('local roofing preview serves the real document and assets without caching', async t => {
  const request = await fixture(t);
  const html = await request('/');
  assert.equal(html.statusCode, 200);
  assert.equal(html.body, '<h1>Local roofing demo</h1>');
  assert.equal(html.headers['Content-Type'], 'text/html; charset=utf-8');
  assert.equal(html.headers['Cache-Control'], 'no-store');
  const css = await request('/assets/style.css?v=1');
  assert.equal(css.headers['Content-Type'], 'text/css; charset=utf-8');
  assert.equal(css.body, 'body { color: black; }');
  assert.equal((await request('/', 'HEAD')).body, '');
});

test('local roofing preview blocks hidden files, traversal, escaping symlinks and writes', async t => {
  const request = await fixture(t);
  for (const path of ['/.env', '/%2eenv', '/.git/config', '/../outside.txt', '/%2e%2e%2foutside.txt', '/assets/escape.txt', '/%invalid', '/missing.html']) {
    const result = await request(path);
    assert.equal(result.statusCode, 404, path);
    assert.doesNotMatch(result.body, /PRIVATE_VALUE|outside secret/);
  }
  assert.equal((await request('/', 'POST')).statusCode, 404);
});
