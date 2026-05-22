/**
 * 第17章 事件 — 事件流
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 17.1 事件流 — 捕获 → 目标 → 冒泡
 */
const app = document.getElementById('app');
const inner = document.createElement('button');
inner.textContent = '点我';
inner.id = 'btn';
app.appendChild(inner);
function log(phase) {
  return (e) => console.log(phase, 'target:', e.target.id, 'current:', e.currentTarget.id || e.currentTarget.tagName);
}
app.addEventListener('click', log('捕获-app'), true);
app.addEventListener('click', log('冒泡-app'));
inner.addEventListener('click', log('目标-btn'));
inner.click();
console.log('顺序: 捕获(app) → 目标(btn) → 冒泡(app)');
