/**
 * 第 2 章 HTML 中的 JavaScript — 2.4 noscript 元素
 * 示例: 01-noscript-渐进增.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-noscript-渐进增.js
 */

/** 2.4 noscript 渐进增强 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};

log('JavaScript 已启用 — 本演示脚本正在运行');
log('若禁用 JS，<noscript> 内的内容会显示');
