import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import parsePost from '../lib/frontmatter.mjs';
import { cleanPostHtml } from '../lib/post-html.mjs';

assert.throws(() => parsePost('---js\ntitle: test\n---\nbody'));
assert.equal(parsePost('---\ntitle: Test\n---\nbody').content, 'body');
const output = cleanPostHtml('<a href="https://example.org" target="_blank">Test</a>' +
  '<img src="/photo.jpg" alt="sample" style="max-width:100%;position:fixed" onload="unused">' +
  '<video controls><source src="/clip.mp4" type="video/mp4"></video>' +
  '<script>unused</script><iframe></iframe><a href="javascript:void(0)">test</a>');
assert.match(output, /rel="noopener noreferrer"/);
assert.match(output, /max-width:100%/);
assert.match(output, /src="\/clip.mp4"/);
assert.doesNotMatch(output, /position|onload|<script|iframe|javascript:/i);

const story = JSON.parse(readFileSync('public/images/posts/agentic-geo-sulwhasoo/story.json', 'utf8'));
assert.doesNotMatch(story, /<(?:script|iframe|object|embed|base)\b|\son[a-z]+\s*=/i);
