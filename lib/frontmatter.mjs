import { parse } from 'yaml';

// Only the blog's YAML header is data. Do not dispatch to executable frontmatter engines.
export default function parsePost(raw) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(raw);
  if (!match) throw new Error('Expected a YAML post header');
  const data = parse(match[1], { schema: 'core', maxAliasCount: 0, resolveKnownTags: false });
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Invalid post metadata');
  return { data, content: raw.slice(match[0].length) };
}
