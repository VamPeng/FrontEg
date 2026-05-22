/**
 * 第20章 JavaScript API — 原生拖放
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 20.6 原生拖放 — draggable / dataTransfer
 */
const src = document.createElement('div');
src.textContent = '拖我';
src.draggable = true;
src.id = 'drag-src';
const drop = document.createElement('div');
drop.textContent = '放到这里';
drop.style.minHeight = '60px';
drop.style.border = '2px dashed #999';
document.getElementById('app')?.append(drop, src);
src.addEventListener('dragstart', (e) => {
  e.dataTransfer.setData('text/plain', 'item-1');
  console.log('dragstart');
});
drop.addEventListener('dragover', (e) => e.preventDefault());
drop.addEventListener('drop', (e) => {
  e.preventDefault();
  console.log('drop data:', e.dataTransfer.getData('text/plain'));
});
console.log('设置 dropEffect / effectAllowed 控制视觉效果');
