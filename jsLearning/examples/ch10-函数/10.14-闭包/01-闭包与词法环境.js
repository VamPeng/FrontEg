/**
 * 第 10 章 函数 — 10.14 闭包
 * 示例: 01-闭包与词法环境.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-闭包与词法环境.js
 */

/** 10.14 闭包与词法环境 */
function createCounter(start = 0) {
  let count = start;
  return {
    inc() { return ++count; },
    dec() { return --count; },
    get() { return count; },
  };
}
console.log('=== 闭包 ===');
const c = createCounter(10);
console.log('inc:', c.inc(), c.inc());
console.log('get:', c.get());
function multiplier(factor) {
  return (n) => n * factor;
}
console.log('double 7:', multiplier(2)(7));
for (var i = 0; i < 3; i++) {
  ((j) => setTimeout(() => console.log('  var+IIFE j=', j), 0))(i);
}
console.log('闭包: 内层函数引用外层变量');
console.log('用途: 模块模式、私有状态、工厂');
console.log('注意: 循环 + var 经典陷阱 → let 或 IIFE');
console.log('闭包持有引用可能导致内存泄漏');
console.log('调试: 闭包变量在 DevTools Scope 可见');
