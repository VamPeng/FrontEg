/**
 * 第16章 DOM2和DOM3 — 遍历
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 16.3 遍历 — TreeWalker / NodeIterator
 */
const root = document.getElementById('app') || document.body;
const walker = document.createTreeWalker(
  root,
  NodeFilter.SHOW_ELEMENT,
  { acceptNode: (n) => (n.tagName === 'DIV' ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP) }
);
let count = 0;
while (walker.nextNode()) {
  count++;
  console.log('TreeWalker 元素:', walker.currentNode.tagName, walker.currentNode.id || '');
}
console.log('DIV 数量:', count);
const iter = document.createNodeIterator(root, NodeFilter.SHOW_TEXT);
let texts = 0;
let node;
while ((node = iter.nextNode())) {
  if (node.textContent.trim()) texts++;
}
console.log('非空文本节点约:', texts);
