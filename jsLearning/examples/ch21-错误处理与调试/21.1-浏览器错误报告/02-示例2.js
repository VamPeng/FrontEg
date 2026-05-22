/**
 * 第21章 错误处理与调试 — 浏览器错误报告
 * 示例: 02-示例2.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 02-示例2.js
 */

/**
const logs = [];
  logs.push({ msg: e.message, file: e.filename, line: e.lineno });
  console.log('捕获 error:', e.message);
});
window.addEventListener('unhandledrejection', (e) => {
