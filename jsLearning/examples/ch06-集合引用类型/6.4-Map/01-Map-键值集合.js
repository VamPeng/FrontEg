/**
 * 第 6 章 集合引用类型 — 6.4 Map
 * 示例: 01-Map-键值集合.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-Map-键值集合.js
 */

/** 6.4 Map 键值集合 */
const map = new Map();
map.set('name', 'Alice');
map.set(42, '数字键');
map.set({ id: 1 }, '对象键');
console.log('=== Map ===');
console.log('size:', map.size);
console.log('get name:', map.get('name'));
console.log('has 42:', map.has(42));
for (const [k, v] of map) {
  console.log('  条目:', k, '→', v);
}
const fromEntries = new Map([['a', 1], ['b', 2]]);
console.log('from entries:', [...fromEntries.keys()]);
map.delete(42);
console.log('delete 后 size:', map.size);
const counts = new Map();
['a', 'b', 'a', 'c', 'a'].forEach((c) => {
  counts.set(c, (counts.get(c) || 0) + 1);
});
console.log('计数 Map:', Object.fromEntries(counts));
console.log('Map vs Object: 任意键、有序、size 属性');
