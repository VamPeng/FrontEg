/**
 * 第 10 章 函数 — 10.6 扩展收集
 * 示例: 01-扩展运算符与-rest.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-扩展运算符与-rest.js
 */

/** 10.6 扩展运算符与 rest 参数 */
const nums = [1, 2, 3];
console.log('=== 扩展 ===');
console.log('Math.max(...nums):', Math.max(...nums));
const copy = [...nums];
const merged = [0, ...nums, 4];
console.log('合并:', merged);
console.log('副本 !== 原:', copy !== nums);
const obj = { a: 1, b: 2 };
const ext = { ...obj, b: 3, c: 4 };
console.log('对象展开:', ext);
function tag(tagName, ...children) {
  return { tag: tagName, children };
}
console.log('rest 收集:', tag('div', 'a', 'b'));
function partial(fn, ...fixed) {
  return (...rest) => fn(...fixed, ...rest);
}
const add = (a, b, c) => a + b + c;
console.log('偏函数:', partial(add, 1)(2, 3));
console.log('浅拷贝：嵌套对象仍共享引用');
console.log('迭代器对象可展开: [...new Set([1,2])]');
console.log('rest 必须是最后一个形参');
console.log('扩展可用于函数调用、数组、对象字面量');
