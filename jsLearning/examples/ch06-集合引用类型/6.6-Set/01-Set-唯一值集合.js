/**
 * 第 6 章 集合引用类型 — 6.6 Set
 * 示例: 01-Set-唯一值集合.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-Set-唯一值集合.js
 */

/** 6.6 Set 唯一值集合 */
const set = new Set([1, 2, 2, 3, 3, 3]);
console.log('=== Set 去重 ===');
console.log('原数组去重:', [...set]);
set.add(4);
set.add(1);
console.log('add 后:', [...set]);
console.log('size:', set.size);
console.log('has 2:', set.has(2));
set.delete(2);
console.log('delete 2:', [...set]);
const union = new Set([...set, ...new Set([3, 5, 6])]);
console.log('并集:', [...union]);
const arr = [1, 2, 2, 3, 1, 4];
const unique = [...new Set(arr)];
console.log('数组去重:', unique);
for (const v of set) console.log('  值:', v);
console.log('Set vs Array: 唯一性、has O(1) 平均');
console.log('WeakSet: 弱引用对象集合，类似 WeakMap');
