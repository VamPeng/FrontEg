/**
 * 第 7 章 迭代器与生成器 — 7.1 理解迭代
 * 示例: 01-迭代-vs-循环索引.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-迭代-vs-循环索引.js
 */

/** 7.1 迭代 vs 循环索引 */
const arr = ['a', 'b', 'c'];
console.log('=== 传统 for ===');
for (let i = 0; i < arr.length; i++) {
  console.log('  index', i, arr[i]);
}
console.log('\n=== for-of 迭代 ===');
for (const v of arr) console.log('  value', v);
console.log('\n可迭代对象:', typeof arr[Symbol.iterator]);
const iter = arr[Symbol.iterator]();
console.log('手动 next:', iter.next());
console.log('手动 next:', iter.next());
console.log('字符串也可迭代:');
for (const ch of 'JS') console.log('  char', ch);
console.log('Map/Set 默认迭代 entries/values');
const set = new Set([1, 2]);
console.log('Set for-of:', [...set]);
console.log('迭代统一消费数据，与实现解耦');
console.log('for-in 遍历可枚举属性，数组慎用');
