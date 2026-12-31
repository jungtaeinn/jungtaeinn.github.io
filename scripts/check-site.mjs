// Verify the statically exported pages that crawlers see, without running client JS.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const origin = 'https://jungtaeinn.github.io';
const robots = readFileSync('out/robots.txt', 'utf8');
assert(!/^Host:/im.test(robots), 'Google ignores Host directives in robots.txt');
assert(robots.split(/\r?\n/).includes('Sitemap: ' + origin + '/sitemap.xml'), 'Missing sitemap in robots.txt');
assert(!/^Disallow:\s*\/(?:\s*$|sitemap|_next)/im.test(robots), 'Check crawler restrictions in robots.txt');
const xml = readFileSync('out/sitemap.xml', 'utf8');
const paths = ['/', '/about/', '/posts/', ...readdirSync('public/posts')
  .filter(file => file.endsWith('.md'))
  .map(file => '/posts/' + file.slice(0, -3) + '/')];
const urls = paths.flatMap(path => [origin + path, origin + '/en' + path]);
const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.deepEqual(locations.sort(), urls.sort(), 'Missing, duplicate or unexpected sitemap URL');

for (const [, entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const url = entry.match(/<loc>([^<]+)<\/loc>/)?.[1];
  const modified = entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
  assert(Number.isFinite(Date.parse(modified)), 'Invalid sitemap date for ' + url);
  const ko = url.replace(origin + '/en/', origin + '/');
  for (const [lang, href] of Object.entries({ ko, en: ko.replace(origin, origin + '/en'), 'x-default': ko })) {
    assert(entry.includes('hreflang="' + lang + '" href="' + href + '"'), 'Invalid ' + lang + ' alternate for ' + url);
  }
}

for (const url of urls) {
  const path = new URL(url).pathname;
  const html = readFileSync('out' + path + 'index.html', 'utf8');
  const ko = path.replace(/^\/en\//, '/');
  const lang = path === ko ? 'ko' : 'en';
  // A crawler should reach every article through normal links even without a sitemap or JS.
  if (ko === '/' || ko === '/posts/') {
    const links = new Set([...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(match => match[1]));
    const prefix = lang === 'en' ? '/en' : '';
    const targets = ko === '/' ? ['/about/', '/posts/'] : paths.filter(p => p.startsWith('/posts/') && p !== '/posts/');
    for (const target of targets) assert(links.has(prefix + target), url + ' missing link to ' + prefix + target);
  }
  assert(html.includes('<html lang="' + lang + '"'), url);
  assert(html.includes('rel="canonical" href="' + url + '"'), url);
  for (const [key, route] of Object.entries({ ko, en: '/en' + ko, 'x-default': ko })) {
    assert(html.includes('hrefLang="' + key + '" href="' + origin + route + '"'), url + ' ' + key);
  }
  const data = [...html.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/gs)]
    .map(match => JSON.parse(match[1]));
  const type = { '/': 'WebSite', '/about/': 'ProfilePage', '/posts/': 'CollectionPage' }[ko] ?? 'BlogPosting';
  assert(data.some(item => item['@type'] === type && item.url === url && item.inLanguage === lang), url + ' ' + type);
  if (type === 'BlogPosting') assert(data.some(item => item['@type'] === 'BreadcrumbList'), url);
}

// Keep a plain-text alternative to the XML sitemap for Search Console.
writeFileSync('out/sitemap.txt', urls.join('\n') + '\n');
console.log('Verified ' + urls.length + ' bilingual pages and generated sitemap.txt.');
