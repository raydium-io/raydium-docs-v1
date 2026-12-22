import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';

const source = await readFile(new URL('../sdk-api/ai-integration.mdx', import.meta.url), 'utf8');
const section = source.split(/^## Indexing recipe\s*$/m)[1]?.split(/^## /m)[0];
const code = section?.match(/```js\s*\n([\s\S]*?)\n```/)?.[1];
assert.ok(code, 'Indexing recipe must contain a standalone js fence');
const readIndex = runInNewContext(`${code}\nreadIndex`, {
  URL,
  fetch() { throw Error('unexpected real fetch'); },
});
const origin = 'https://docs.raydium.io';

function fixture(entries) {
  const calls = [];
  const get = async (url, options) => {
    const href = String(url);
    calls.push(href);
    assert.equal(options?.redirect, 'error');
    assert.equal(new URL(href).origin, origin, 'must never contact another origin');
    const item = entries[href];
    if (!item) throw Error(`Unexpected request: ${href}`);
    if (item.redirect) throw Error(`Blocked redirect to ${item.redirect}`);
    return {
      status: item.status ?? 200,
      url: item.url ?? href,
      headers: { get: () => item.type ?? (href.endsWith('.txt') ? 'text/plain' : 'text/markdown; charset=utf-8') },
      text: async () => item.body ?? '',
    };
  };
  return { get, calls };
}

test('resolves and deduplicates permitted links, indexes and specs', async () => {
  const root = `${origin}/llms.txt`;
  const page = `${origin}/user-flows/example.md`;
  const nested = `${origin}/_llms/extra.txt`;
  const relative = `${origin}/_llms/relative.md`;
  const spec = `${origin}/api-reference/openapi/test.yaml`;
  const { get, calls } = fixture({
    [root]: { body: `
- [page](${page})
- [duplicate](${page}#intro)
- [spec](/api-reference/openapi/test.yaml)
- [nested](/_llms/extra.txt)
- [unlisted](/_llms/other.txt)
- [external](https://example.org/a.md)
- [auth](https://user@docs.raydium.io/private.md)
- [query](/query.md?x=1)
- [locale](/_llms/zh.txt)` },
    [nested]: { body: `
- [cycle](/_llms/extra.txt)
- [page](${page})
- [relative](relative.md)` },
    [relative]: { body: '# Relative' },
    [page]: { body: '# Example' },
  });
  const result = await readIndex(get, ['/_llms/extra.txt']);
  assert.deepEqual(new Map(result.pages), new Map([[page, '# Example'], [relative, '# Relative']]));
  assert.deepEqual([...result.specs], [spec]);
  assert.deepEqual(calls.sort(), [root, page, nested, relative].sort());
});

test('rejects failed, mistyped, redirected and mismatched responses', async () => {
  const root = `${origin}/llms.txt`;
  for (const item of [
    { status: 404 },
    { type: 'text/html' },
    { url: 'https://example.org/llms.txt' },
    { redirect: 'https://example.org/llms.txt' },
  ]) {
    const { get, calls } = fixture({ [root]: item });
    await assert.rejects(readIndex(get), /Unexpected response|Blocked redirect/);
    assert.deepEqual(calls, [root]);
  }
});

test('rejects an HTML fallback at a Markdown URL', async () => {
  const { get } = fixture({
    [`${origin}/llms.txt`]: { body: '- [Page](/missing.md)' },
    [`${origin}/missing.md`]: { type: 'text/html' },
  });
  await assert.rejects(readIndex(get), /Unexpected response.*missing.md/);
});

test('enforces the 400 request ceiling', async () => {
  const root = `${origin}/llms.txt`;
  const entries = { [root]: { body: Array.from({ length: 401 }, (_, i) => `- [p](/p${i}.md)`).join('\n') } };
  for (let i = 0; i < 401; i++) entries[`${origin}/p${i}.md`] = { body: 'page' };
  const { get, calls } = fixture(entries);
  await assert.rejects(readIndex(get), /400|limit|cap/i);
  assert.equal(calls.length, 400);
});
