/**
 * 第 1 章 什么是 JavaScript — 1.3 JavaScript 版本
 * 示例: 02-检测当前引擎支持的语法.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 02-检测当前引擎支持的语法.js
 */

/** 检测当前引擎支持的语法（Node 环境） */
const checks = [
  { name: '可选链', test: () => eval('({a:1})?.a') },
  { name: '空值合并', test: () => eval('null ?? "default"') },
  { name: 'BigInt', test: () => typeof BigInt(1) === 'bigint' },
  { name: 'globalThis', test: () => typeof globalThis === 'object' },
];

console.log('\n=== 当前运行时特性检测 ===');
checks.forEach(({ name, test }) => {
  let ok = false;
  try { ok = !!test(); } catch { ok = false; }
  console.log(`  ${name}: ${ok ? '✓ 支持' : '✗ 不支持'}`);
});
