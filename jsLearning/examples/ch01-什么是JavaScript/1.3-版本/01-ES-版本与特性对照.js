/**
 * 第 1 章 什么是 JavaScript — 1.3 JavaScript 版本
 * 示例: 01-ES-版本与特性对照.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-ES-版本与特性对照.js
 */

/** 1.3 ES 版本与特性对照 */
const esVersions = [
  { ver: 'ES5', year: 2009, features: ['strict', 'JSON', 'Array方法增强'] },
  { ver: 'ES2015', year: 2015, features: ['let/const', 'class', 'Promise', '模块'] },
  { ver: 'ES2017', year: 2017, features: ['async/await', 'Object.values/entries'] },
  { ver: 'ES2020', year: 2020, features: ['?.', '??', 'BigInt', 'globalThis'] },
  { ver: 'ES2022', year: 2022, features: ['at()', 'class fields', 'top-level await'] },
];

console.log('=== ECMAScript 版本特性 ===');
for (const { ver, year, features } of esVersions) {
  console.log(`${ver} (${year}): ${features.join(' · ')}`);
}
