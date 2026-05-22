/**
 * 第 6 章 集合引用类型 — 6.2 Array
 * 示例: 04-filter.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 04-filter.js
 */

/** 6.2 迭代方法 filter */
const nums = [3, 1, 4, 1, 5];
const evens = nums.filter((n) => n % 2 === 0);
console.log('filter 偶数:', evens);
