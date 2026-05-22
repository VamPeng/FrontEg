/**
 * 第17章 事件 — 模拟事件
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 17.6 模拟事件 — MouseEvent / CustomEvent
 */
const btn = document.createElement('button');
btn.textContent = '模拟点击';
document.getElementById('app')?.appendChild(btn);
btn.addEventListener('click', () => console.log('按钮被点击'));
const simulated = new MouseEvent('click', {
  bubbles: true,
  cancelable: true,
  view: window,
});
btn.dispatchEvent(simulated);
document.addEventListener('app:ready', (e) => {
  console.log('CustomEvent detail:', e.detail);
});
document.dispatchEvent(new CustomEvent('app:ready', {
  detail: { version: 4, chapter: 17 },
}));
console.log('现代 UI 测试可用 dispatchEvent 触发交互');
