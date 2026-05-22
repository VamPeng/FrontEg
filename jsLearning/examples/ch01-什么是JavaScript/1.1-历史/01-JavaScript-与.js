/**
 * 第 1 章 什么是 JavaScript — 1.1 简短的历史回顾
 * 示例: 01-JavaScript-与.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-JavaScript-与.js
 */

/** 1.1 JavaScript 与 ECMAScript 的历史脉络 */
const timeline = [
  { year: 1995, event: 'Brendan Eich 在 Netscape 10 天内创造 JavaScript' },
  { year: 1997, event: 'ECMA-262 首版，JavaScript 标准化为 ECMAScript' },
  { year: 2009, event: 'ES5 发布，严格模式与 JSON 原生支持' },
  { year: 2015, event: 'ES6/ES2015：let、class、Promise、模块' },
  { year: 2020, event: 'ES2020：可选链 ?.、空值合并 ??、BigInt' },
];

console.log('=== JavaScript 发展时间线 ===');
timeline.forEach(({ year, event }) => {
  console.log(`[${year}] ${event}`);
});
