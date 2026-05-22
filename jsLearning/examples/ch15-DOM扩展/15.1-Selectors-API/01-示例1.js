/**
 * 第15章 DOM扩展 — Selectors API
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 15.1 Selectors API — querySelector / matches
 * 在浏览器中运行；Node 下用 JSDOM 或仅阅读逻辑
 */
const root = typeof document !== 'undefined' ? document : null;
if (!root) {
  console.log('Selectors API 需在浏览器环境演示');
  console.log('document.querySelector("#app")');
  console.log('element.matches(".active")');
} else {
  const app = document.querySelector('#app');
  const all = document.querySelectorAll('p');
  console.log('querySelector #app:', app?.id);
  console.log('querySelectorAll p 数量:', all.length);
  const el = document.createElement('div');
  el.className = 'box active';
  console.log('matches .active:', el.matches('.active'));
  console.log('closest body:', el.closest('body')?.tagName);
}
