/**
 * 第26章 模块 — ES6之前的模块加载器
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 26.3 历史加载器 — AMD / CommonJS 概念
 */
const patterns = {
  CommonJS: 'module.exports / require() — Node 默认',
  AMD: 'define([deps], factory) — RequireJS 浏览器',
  UMD: '兼容多种环境的包装',
};
console.log('CommonJS 同步加载，适合服务端');
console.log('AMD 异步，适合浏览器按需加载');
Object.entries(patterns).forEach(([k, v]) => console.log(k + ':', v));
console.log('现代统一为 ES Module (import/export)');
