/**
 * 第16章 DOM2和DOM3 — 范围
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 16.4 范围 — Range 选区与高亮
 */
const p = document.createElement('p');
p.textContent = 'JavaScript 高级程序设计 第4版';
document.getElementById('app')?.appendChild(p);
const range = document.createRange();
const textNode = p.firstChild;
range.setStart(textNode, 11);
range.setEnd(textNode, 15);
console.log('选中文本:', range.toString());
const sel = window.getSelection();
sel.removeAllRanges();
sel.addRange(range);
console.log('selection 范围:', sel.toString());
range.collapse(true);
console.log('折叠后 collapsed:', range.collapsed);
