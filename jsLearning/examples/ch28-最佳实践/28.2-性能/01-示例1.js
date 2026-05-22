/**
 * 第28章 最佳实践 — 性能
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
const items = Array.from({ length: 5000 }, (_, i) => ({ id: i, v: i % 100 }));
 * 28.2 性能 — 测量后再优化
 */
console.time('filter-map');
