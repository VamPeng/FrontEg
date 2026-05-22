/**
 * 第16章 DOM2和DOM3 — DOM演进
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 16.1 DOM 演进 — 节点类型与 Node 接口
 */
console.log('Node 常量:', {
  ELEMENT_NODE: 1,
  TEXT_NODE: 3,
  DOCUMENT_NODE: 9,
});
const doc = document;
const body = doc.body;
console.log('document.nodeType:', doc.nodeType);
console.log('body.nodeName:', body.nodeName);
console.log('body.childNodes 含文本节点数:', body.childNodes.length);
console.log('body.children 仅元素数:', body.children.length);
const text = doc.createTextNode('hello');
console.log('文本节点 nodeValue:', text.nodeValue);
