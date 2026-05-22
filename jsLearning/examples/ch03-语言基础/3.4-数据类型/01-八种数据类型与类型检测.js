/**
 * 第 3 章 语言基础 — 3.4 数据类型
 * 示例: 01-八种数据类型与类型检测.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-八种数据类型与类型检测.js
 */

/** 3.4 八种数据类型与类型检测 */
const samples = {
  undefined: undefined,
  null: null,
  boolean: true,
  number: 42,
  bigint: 100n,
  string: 'hello',
  symbol: Symbol('id'),
  object: { a: 1 },
};
console.log('=== typeof 检测 ===');
Object.entries(samples).forEach(([k, v]) => {
  console.log(`  ${k}: typeof = ${typeof v}`);
});
console.log('\n特殊: typeof null ===', typeof null);
function getType(v) {
  if (v === null) return 'null';
  if (Array.isArray(v)) return 'array';
  return typeof v;
}
console.log('getType(null):', getType(null));
console.log('getType([]):', getType([]));
const str = 'text';
const num = Number('123');
const bool = Boolean(0);
console.log('\n显式转换:', num, bool, String(42));
console.log('==  vs ===');
console.log('  0 == false:', 0 == false);
console.log('  0 === false:', 0 === false);
console.log('  null == undefined:', null == undefined);
console.log('  null === undefined:', null === undefined);
