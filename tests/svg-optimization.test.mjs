import test from 'node:test';
import assert from 'node:assert/strict';
import { optimize } from 'svgo';

// SVGO's custom DOM adapter must remain compatible with the patched selector libraries.
test('SVG optimization preserves selector targeting, colors and geometry', () => {
  const source = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 10">
    <style>
      .brand > path[data-kind="primary"]:not(.muted) { fill: #123456 }
      .brand > path.muted { fill: #abcdef }
    </style>
    <g class="brand">
      <path data-kind="primary" d="M0 0h10v10H0z"/>
      <path class="muted" d="M10 0h10v10H10z"/>
    </g>
  </svg>`;
  const { data } = optimize(source, { multipass: true });
  assert.match(data, /viewBox="0 0 20 10"/);
  assert.doesNotMatch(data, /<style\b/);
  const paths = [...data.matchAll(/<path\b[^>]*>/g)].map(match => match[0]);
  assert.equal(paths.length, 2);
  assert.match(paths.find(path => path.includes('data-kind="primary"')), /fill[:=]"?#123456/);
  assert.match(paths.find(path => !path.includes('data-kind="primary"')), /fill[:=]"?#abcdef/);
});
