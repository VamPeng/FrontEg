/**
 * 第 14 章 DOM — 14.1 DOM 节点
 * 示例: 01-节点类型与节点树.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-节点类型与节点树.js
 */

/** 14.1 节点类型与节点树 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};
log('=== 节点类型 ===');
log('Node.ELEMENT_NODE = ' + Node.ELEMENT_NODE);
log('Node.TEXT_NODE = ' + Node.TEXT_NODE);
log('Node.DOCUMENT_NODE = ' + Node.DOCUMENT_NODE);
log('document.nodeName: ' + document.nodeName);
log('document.documentElement: ' + document.documentElement.tagName);
log('body nodeType: ' + document.body.nodeType);
log('body childNodes 数: ' + document.body.childNodes.length);
log('body children 数: ' + document.body.children.length);
const text = document.createTextNode('文本节点');
log('createTextNode nodeValue: ' + text.nodeValue);
log('childNodes 含文本，children 仅元素');
log('nodeType/nodeName/nodeValue 三要素');
log('Element 继承 Node，额外 tagName/attributes');
log('DocumentFragment 批量插入优化性能');
