/**
 * 第 6 章 集合引用类型 — 6.2 Array
 * 示例: 03-map.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 03-map.js
 */

/** 6.2 迭代方法 map */
const nums = [3, 1, 4, 1, 5];
const doubled = nums.map((n) => n * 2);
console.log('map *2:', doubled);
