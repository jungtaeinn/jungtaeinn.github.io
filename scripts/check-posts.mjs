import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { isDeepStrictEqual as equal } from 'node:util';
import parsePost from '../lib/frontmatter.mjs';
import { remark } from 'remark';
import gfm from 'remark-gfm';

const parser = remark().use(gfm);
const pairing = process.argv.includes('--pair');
const lock = 'posts.lock.json';
const previous = existsSync(lock) ? JSON.parse(readFileSync(lock, 'utf8')) : {};
const current = {};
const errors = [];
const languages = { ko: 'public/posts/', en: 'public/posts/en/' };
const files = new Set(Object.values(languages).flatMap(dir =>
  existsSync(dir) ? readdirSync(dir).filter(name => name.endsWith('.md')) : []
));

function inspect(file, lang) {
  const raw = readFileSync(languages[lang] + file, 'utf8').replace(/\r\n/g, '\n');
  const { data, content } = parsePost(raw);
  const { title, excerpt, ...shared } = data;
  if (!title?.trim() || !excerpt?.trim() || !content.trim()) errors.push(file + ': empty ' + lang + ' title, excerpt or body');
  const structure = [], links = [], code = [];
  function link(url) {
    const local = url.replace(/^https:\/\/jungtaeinn\.github\.io\//, '/');
    if (/^\/(en\/)?(posts|about)(\/|$)/.test(local)) {
      if (local.startsWith('/en/') !== (lang === 'en')) errors.push(file + ': wrong locale for ' + url);
      links.push(local.replace(/^\/en\//, '/').replace(/\/(?=#|$)/, ''));
    } else links.push(url);
  }
  function walk(node) {
    const { type, value } = node;
    if (['heading', 'paragraph', 'blockquote', 'listItem', 'table', 'tableRow', 'tableCell', 'code', 'inlineCode', 'html', 'image', 'link'].includes(type)) {
      structure.push(type + (node.depth ?? ''));
    }
    if (node.url) link(node.url);
    if (type === 'html') {
      for (const match of value.matchAll(/\b(?:href|src|poster)=["']([^"']+)["']/gi)) link(match[1]);
      for (const match of value.matchAll(/<(figure|figcaption|img|video|source|iframe)\b/gi)) structure.push(match[1]);
    }
    if (type === 'code') code.push({ lang: node.lang, lines: value.split('\n').map(line => line.trimEnd()) });
    node.children?.forEach(walk);
  }
  walk(parser.parse(content));
  const hash = createHash('sha256').update(raw.trimEnd()).digest('hex');
  return { shared, structure, links, code, hash, content };
}

let blocks = 0;
for (const file of [...files].sort()) {
  const missing = Object.values(languages).find(dir => !existsSync(dir + file));
  if (missing) {
    errors.push('Missing translation pair: ' + missing + file);
    continue;
  }
  const ko = inspect(file, 'ko'), en = inspect(file, 'en');
  if (ko.content.trim() === en.content.trim()) errors.push(file + ': identical bodies, translate both editions');
  for (const field of ['shared', 'structure', 'links']) {
    if (!equal(ko[field], en[field])) errors.push(file + ': different ' + field + ' in Korean and English');
  }
  blocks += ko.code.length;
  ko.code.forEach(({ lang, lines }, i) => {
    const other = en.code[i];
    // Localize comments, prompts and example dialogue. Preserve all non-translated code.
    if (!other || lang !== other.lang || lines.length !== other.lines.length ||
        lines.some((line, n) => /[가-힣]/.test(line) ? !other.lines[n].trim() : line !== other.lines[n])) {
      errors.push(file + ': check code block ' + (i + 1) + ' for missing lines or changed code');
    }
  });
  const pair = { ko: ko.hash, en: en.hash };
  current[file] = pair;
  const old = previous[file];
  if (old && (old.ko === pair.ko) !== (old.en === pair.en)) {
    errors.push(file + ': only ' + (old.ko === pair.ko ? 'English' : 'Korean') + ' changed. Update the corresponding edition too.');
  }
}

if (!files.size) errors.push('No posts found.');
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else if (pairing) {
  writeFileSync(lock, JSON.stringify(current, null, 2) + '\n');
  console.log('Recorded reviewed translations in ' + lock);
} else if (!equal(current, previous)) {
  console.error('Review both editions, run pnpm posts:pair and commit posts.lock.json with the articles.');
  process.exitCode = 1;
}
if (!process.exitCode) console.log(files.size + ' bilingual posts checked, ' + blocks + ' matching code blocks per language.');
