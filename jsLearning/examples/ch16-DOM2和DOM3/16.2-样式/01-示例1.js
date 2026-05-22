/**
 * 第16章 DOM2和DOM3 — 样式
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 16.2 样式 — style / getComputedStyle / classList
 */
const box = document.createElement('div');
box.style.width = '120px';
box.style.height = '40px';
box.style.backgroundColor = 'steelblue';
box.style.color = '#fff';
box.style.padding = '8px';
box.textContent = '样式演示';
document.getElementById('app')?.appendChild(box);
const computed = getComputedStyle(box);
console.log('内联 width:', box.style.width);
console.log('计算后 width:', computed.width);
console.log('计算后 backgroundColor:', computed.backgroundColor);
box.classList.add('rounded');
console.log('offsetWidth:', box.offsetWidth, 'offsetHeight:', box.offsetHeight);
