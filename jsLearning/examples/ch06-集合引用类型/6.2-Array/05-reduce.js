/**
 * 第 6 章 集合引用类型 — 6.2 Array
 * 示例: 05-reduce.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 05-reduce.js
 */

/** 6.2 迭代方法 reduce */
const nums = [3, 1, 4, 1, 5];
const total = nums.reduce((a, b) => a + b, 0);
console.log('reduce 求和:', total);
