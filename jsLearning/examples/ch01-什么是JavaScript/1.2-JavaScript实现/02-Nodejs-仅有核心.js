/**
 * 第 1 章 什么是 JavaScript — 1.2 JavaScript 实现
 * 示例: 02-Nodejs-仅有核心.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 02-Nodejs-仅有核心.js
 */

/** Node.js 仅有核心 + Node API，无 DOM/BOM */
const nodeCaps = { hasDOM: false, hasBOM: false, hasFS: true };
const browserCaps = { hasDOM: true, hasBOM: true, hasFS: false };
console.log('\n=== 宿主能力对比 ===');
console.log('Node.js:', nodeCaps);
console.log('浏览器:', browserCaps);
