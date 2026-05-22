/**
 * 第 2 章 HTML 中的 JavaScript — 2.1 script 元素
 * 示例: 01-script-加载策略说.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-script-加载策略说.js
 */

/** 2.1 script 加载策略说明（在浏览器中运行） */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
  console.log(msg);
};

log('当前脚本以 type="module" 加载（默认 defer 行为）');
log('document.readyState: ' + document.readyState);

const strategies = [
  { attr: '(无)', behavior: '阻塞解析，立即下载并执行' },
  { attr: 'async', behavior: '异步下载，完成即执行，顺序不确定' },
  { attr: 'defer', behavior: '异步下载，DOM 解析后按序执行' },
  { attr: 'type=module', behavior: '默认 defer，严格模式，支持 import' },
];

log('\n=== script 属性对比 ===');
strategies.forEach(({ attr, behavior }) => log(`  ${attr}: ${behavior}`));
