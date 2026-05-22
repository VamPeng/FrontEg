/**
 * 第19章 表单脚本 — 表单基础
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 19.1 表单基础 — form 元素与 submit 事件
 */
const form = document.createElement('form');
form.innerHTML = '<input name="user" value="alice"><button type="submit">提交</button>';
document.getElementById('app')?.appendChild(form);
form.addEventListener('submit', (e) => {
  e.preventDefault();
  console.log('阻止默认提交');
  console.log('elements 数量:', form.elements.length);
  console.log('user 字段值:', form.elements.user.value);
});
form.requestSubmit();
console.log('form.method/action 可配置 HTTP 提交方式');
