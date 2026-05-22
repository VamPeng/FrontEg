/**
 * 第15章 DOM扩展 — HTML5
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 15.3 HTML5 — classList / dataset / contenteditable
 */
const box = document.createElement('div');
box.id = 'demo-box';
box.dataset.userId = '42';
box.dataset.role = 'admin';
box.classList.add('card', 'highlight');
box.classList.toggle('hidden', false);
box.setAttribute('contenteditable', 'true');
box.textContent = '可编辑区域';
document.getElementById('app')?.appendChild(box);
console.log('classList:', [...box.classList]);
console.log('dataset:', { ...box.dataset });
console.log('contentEditable:', box.isContentEditable);
box.classList.remove('highlight');
console.log('移除 highlight 后:', box.className);
