// GitHub Pages serves static files. Authorize only the Next.js bootstrap
// scripts produced by this build, without allowing arbitrary inline JS.
import { createHash } from 'node:crypto';
import { globSync, readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const pages = globSync('out/**/*.html');
assert(pages.length, 'Missing static export');
for (const path of pages) {
  const html = readFileSync(path, 'utf8');
  assert(html.includes('<head>'), path);
  const hashes = new Set();
  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (!body || attrs.includes('type="application/ld+json"')) continue;
    assert(['(globalThis["TURBOPACK"]', '(self.__next_f=', 'self.__next_f.push(']
      .some(prefix => body.startsWith(prefix)), 'Review unexpected inline script in ' + path);
    hashes.add("'sha256-" + createHash('sha256').update(body.replace(/\r\n?/g, '\n')).digest('base64') + "'");
  }
  const policy = [
    "default-src 'self'", "base-uri 'none'", "object-src 'none'", "form-action 'none'",
    "script-src 'self' https://www.googletagmanager.com " + [...hashes].join(' '),
    "script-src-attr 'none'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com",
    "connect-src 'self' https://countapi.mileshilliard.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
    "frame-src 'self' https://www.googletagmanager.com",
  ].join('; ');
  const meta = '<meta http-equiv="Content-Security-Policy" content="' + policy + '">';
  writeFileSync(path, html.replace(/<head>(<meta charset="utf-8"\s*\/?>)?/i, match => match + meta));
}
console.log('Applied content security policy to ' + pages.length + ' static HTML files.');
