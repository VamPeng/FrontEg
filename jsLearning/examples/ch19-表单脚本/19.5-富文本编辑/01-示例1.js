/**
 * 第19章 表单脚本 — 富文本编辑
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 19.5 富文本 — contenteditable
 */
const editor = document.createElement('div');
editor.contentEditable = 'true';
editor.innerHTML = '<b>粗体</b> 与 <i>斜体</i>';
editor.style.border = '1px solid #ccc';
editor.style.padding = '8px';
document.getElementById('app')?.appendChild(editor);
console.log('isContentEditable:', editor.isContentEditable);
console.log('innerHTML:', editor.innerHTML);
console.log('innerText:', editor.innerText);
editor.focus();
console.log('可监听 input 事件同步到存储或 markdown 转换');
