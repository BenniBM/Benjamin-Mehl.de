// Remark plugin, production builds only: removes [TODO: ...] placeholders from Markdown,
// then drops paragraphs and list items left empty and headings left without content.
const TODO = /\s*\[TODO[^\]]*\]/g;

const textOf = (node) =>
  node.type === 'text' || node.type === 'inlineCode' ? node.value : (node.children ?? []).map(textOf).join('');

function strip(node) {
  if (node.type === 'text') node.value = node.value.replace(TODO, '');
  if (!node.children) return;
  node.children.forEach(strip);
  node.children = node.children.filter((c) => {
    if (c.type === 'paragraph' || c.type === 'listItem') return textOf(c).trim() !== '';
    if (c.type === 'list') return c.children.length > 0;
    return true;
  });
}

export default function remarkHideTodos() {
  return (tree) => {
    strip(tree);
    // A heading is empty if the next block is a heading of the same or a higher level, or nothing.
    tree.children = tree.children.filter((c, i, all) => {
      if (c.type !== 'heading') return true;
      const next = all[i + 1];
      return next && !(next.type === 'heading' && next.depth <= c.depth);
    });
  };
}
