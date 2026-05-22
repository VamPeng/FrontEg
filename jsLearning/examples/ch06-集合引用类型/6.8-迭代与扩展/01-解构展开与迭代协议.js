/**
 * 第 6 章 集合引用类型 — 6.8 迭代与扩展操作
 * 示例: 01-解构展开与迭代协议.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-解构展开与迭代协议.js
 */

/** 6.8 解构、展开与迭代协议 */
const [first, second, ...rest] = [10, 20, 30, 40];
console.log('=== 数组解构 ===');
console.log('first:', first, 'rest:', rest);
const { name, age, ...others } = { name: 'Bob', age: 25, city: '上海' };
console.log('对象解构:', name, age, others);
const arr1 = [1, 2];
const merged = [...arr1, 3, ...[4, 5]];
console.log('展开合并:', merged);
function sum(a, b, c) { return a + b + c; }
console.log('展开传参:', sum(...[1, 2, 3]));
const iterable = {
  *[Symbol.iterator]() {
    yield 1; yield 2; yield 3;
  },
};
console.log('自定义可迭代:', [...iterable]);
const map = new Map([['x', 1], ['y', 2]]);
console.log('Map 迭代:', [...map.entries()]);
console.log('for-of 消费任何实现 Symbol.iterator 的对象');
console.log('剩余/rest 必须位于解构最后');
