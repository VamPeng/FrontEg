/**
 * 第 10 章 函数 — 10.3 参数
 * 示例: 01-参数arguments.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-参数arguments.js
 */

/** 10.3 参数、arguments 与 length */
function logArgs(a, b, c) {
  console.log('  形参 length:', logArgs.length);
  console.log('  arguments:', [...arguments]);
  return a + b + (c ?? 0);
}
console.log('=== 参数机制 ===');
console.log('logArgs(1,2):', logArgs(1, 2));
console.log('logArgs(1,2,3):', logArgs(1, 2, 3));
function restOnly(x, ...rest) {
  console.log('  rest:', rest);
  return x + rest.reduce((s, n) => s + n, 0);
}
console.log('restOnly:', restOnly(10, 1, 2, 3));
console.log('箭头函数无 arguments 对象');
const arrow = (...a) => a;
console.log('箭头 rest:', arrow(1, 2));
console.log('参数按值传递（原始）/ 按共享引用（对象）');
function check(a, b = a) { return b; }
console.log('默认参数可引用前面形参:', check(5));
console.log('多余实参不会报错，缺少为 undefined');
console.log('严格模式下 arguments 与形参不同步');
