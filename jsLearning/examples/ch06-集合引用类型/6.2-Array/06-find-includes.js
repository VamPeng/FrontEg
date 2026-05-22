/**
 * 第 6 章 集合引用类型 — 6.2 Array
 * 示例: 06-find-includes.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 06-find-includes.js
 */

/** 6.2 find 与 includes */
const nums = [3, 1, 4, 1, 5];
console.log('find >3:', nums.find((n) => n > 3));
console.log('includes(4):', nums.includes(4));
