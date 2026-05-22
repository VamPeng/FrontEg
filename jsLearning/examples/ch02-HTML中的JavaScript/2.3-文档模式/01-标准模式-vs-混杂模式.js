/**
 * 第 2 章 HTML 中的 JavaScript — 2.3 文档模式
 * 示例: 01-标准模式-vs-混杂模式.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-标准模式-vs-混杂模式.js
 */

/** 2.3 标准模式 vs 混杂模式 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};

const mode = document.compatMode;
log('document.compatMode: ' + mode);
log(mode === 'CSS1Compat' ? '→ 标准模式（有 DOCTYPE html）' : '→ 混杂模式（Quirks Mode）');
