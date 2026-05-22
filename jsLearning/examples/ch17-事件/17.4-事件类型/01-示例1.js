/**
 * 第17章 事件 — 事件类型
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 17.4 事件类型 — input / keyboard / focus
 */
const input = document.createElement('input');
input.type = 'text';
input.placeholder = '输入试试';
document.getElementById('app')?.appendChild(input);
input.addEventListener('input', (e) => {
  console.log('input 值:', e.target.value);
});
input.addEventListener('keydown', (e) => {
  console.log('keydown key:', e.key, 'code:', e.code);
});
input.addEventListener('focus', () => console.log('focus'));
input.addEventListener('blur', () => console.log('blur'));
input.value = 'hi';
input.dispatchEvent(new Event('input', { bubbles: true }));
input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
console.log('常见: click, input, change, submit, load, resize');
