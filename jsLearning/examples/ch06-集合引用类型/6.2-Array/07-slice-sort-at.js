/**
 * 第 6 章 集合引用类型 — 6.2 Array
 * 示例: 07-slice-sort-at.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 07-slice-sort-at.js
 */

/** 6.2 slice、sort、at */
const nums = [3, 1, 4, 1, 5];
console.log('slice(0,3):', nums.slice(0, 3));
console.log('sort:', [...nums].sort((a, b) => a - b));
console.log('at(-1):', nums.at(-1));
