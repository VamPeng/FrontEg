/**
 * 第17章 事件 — 事件对象
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 17.3 事件对象 — preventDefault / stopPropagation
 */
const link = document.createElement('a');
link.href = 'https://example.com';
link.textContent = '链接';
document.getElementById('app')?.appendChild(link);
link.addEventListener('click', (e) => {
  e.preventDefault();
  console.log('已阻止默认跳转');
  console.log('type:', e.type, 'bubbles:', e.bubbles);
  console.log('target:', e.target.tagName);
});
link.click();
const btn = document.createElement('button');
btn.textContent = '停止冒泡';
document.getElementById('app')?.appendChild(btn);
btn.addEventListener('click', (e) => {
  e.stopPropagation();
  console.log('stopPropagation 已调用');
});
