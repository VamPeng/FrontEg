/**
 * 第26章 模块 — 理解模块模式
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 26.1 模块模式 — IIFE + 私有变量
 */
const CounterModule = (function () {
  let count = 0;
  return {
    increment() { count++; return count; },
    getCount() { return count; },
  };
})();
console.log('increment:', CounterModule.increment());
console.log('increment:', CounterModule.increment());
console.log('getCount:', CounterModule.getCount());
console.log('无法直接访问 count，避免全局污染');
console.log('局限: 难以静态分析、无标准依赖管理');
