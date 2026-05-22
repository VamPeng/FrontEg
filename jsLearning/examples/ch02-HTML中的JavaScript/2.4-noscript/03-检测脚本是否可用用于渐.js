/**
 * 第 2 章 HTML 中的 JavaScript — 2.4 noscript 元素
 * 示例: 03-检测脚本是否可用用于渐.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 03-检测脚本是否可用用于渐.js
 */

/** 检测脚本是否可用（用于渐进增强） */
const jsEnabled = true;
document.documentElement.classList.add(jsEnabled ? 'js' : 'no-js');
log('\n<html> classList: ' + document.documentElement.className);
log('CSS 可用 .js / .no-js 切换样式');
