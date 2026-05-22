/**
 * 第21章 错误处理与调试 — 浏览器错误报告
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
const logs = [];
 * 21.1 浏览器错误报告 — window.onerror
 */
window.addEventListener('error', (e) => {
