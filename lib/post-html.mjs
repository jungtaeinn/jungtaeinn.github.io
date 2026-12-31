import sanitizeHtml from 'sanitize-html';

// Keep the blog's hand-authored figures, grids and videos. Styles may contain
// dimensions, colors and gradients, but never resource references or escapes.
const properties = [
  'text-align', 'margin', 'max-width', 'height', 'display', 'grid-template-columns',
  'gap', 'text-decoration', 'padding', 'border-radius', 'background', 'border',
  'font-size', 'opacity', 'width', 'color', 'box-shadow', 'align-items', 'margin-bottom',
  'margin-right', 'font-weight', 'margin-top', 'flex-wrap',
];
const value = /^(?:(?:rgba?|linear-gradient|repeat|minmax|min)\(|[a-zA-Z0-9.,#% )-](?!\())+$/;

export function cleanPostHtml(html) {
  return sanitizeHtml(html, {
    allowedTags: [...sanitizeHtml.defaults.allowedTags, 'img', 'video', 'source'],
    allowedAttributes: {
      '*': ['style'],
      a: ['href', 'title', 'target', 'rel'],
      img: ['alt', 'src', 'width', 'height', 'loading', 'decoding', 'title'],
      video: ['controls', 'playsinline', 'preload', 'poster', 'src', 'width', 'height'],
      source: ['src', 'type'],
      code: ['class'],
      td: ['align'], th: ['align'], ol: ['start'],
    },
    allowedClasses: { code: [/^language-[\w#+.-]+$/] },
    allowedStyles: { '*': Object.fromEntries(properties.map(key => [key, [value]])) },
    allowedSchemes: ['https', 'mailto'],
    allowProtocolRelative: false,
    transformTags: {
      a(tagName, attribs) {
        if (attribs.target === '_blank') attribs.rel = 'noopener noreferrer';
        else delete attribs.target;
        return { tagName, attribs };
      },
    },
  });
}
