/**
 * 第 6 章 集合引用类型 — 6.2 Array
 * 示例: 02-push-pop.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 02-push-pop.js
 */

/** 6.2 变异方法 push / pop */
const nums = [3, 1, 4, 1, 5];
nums.push(9);
console.log('push(9):', nums);
console.log('pop():', nums.pop(), '→ 数组:', nums);
