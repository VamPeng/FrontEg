/**
 * 第 1 章 什么是 JavaScript — 1.1 简短的历史回顾
 * 示例: 02-ECMAScript-是.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 02-ECMAScript-是.js
 */

/** ECMAScript 是语言规范，JavaScript 是商业实现名 */
const layers = {
  core: 'ECMAScript — 语法、类型、语句、关键字',
  dom: 'DOM — 文档对象模型 API',
  bom: 'BOM — 浏览器对象模型（window、location 等）',
};

console.log('\n=== 三层实现 ===');
Object.entries(layers).forEach(([k, v]) => console.log(`  ${k}: ${v}`));
