/** Markdown plugin: open http(s) links in a new tab. */
export const externalLinks = {
  name: 'external-links',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      if (!/^https?:/.test(String(node.properties?.href ?? ''))) return;
      ctx.setProperty(node, 'rel', 'noopener noreferrer');
      ctx.setProperty(node, 'target', '_blank');
    },
  },
};
