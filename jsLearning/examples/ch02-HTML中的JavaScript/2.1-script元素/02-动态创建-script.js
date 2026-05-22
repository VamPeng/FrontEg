/**
 * 第 2 章 HTML 中的 JavaScript — 2.1 script 元素
 * 示例: 02-动态创建-script.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 02-动态创建-script.js
 */

/** 动态创建 script 元素 */
const btn = document.createElement('button');
btn.textContent = '动态加载脚本';
btn.onclick = () => {
  const s = document.createElement('script');
  s.src = 'data:text/javascript,console.log("动态脚本已执行")';
  s.onload = () => log('动态脚本 onload 触发');
  document.body.appendChild(s);
};
output.appendChild(btn);
