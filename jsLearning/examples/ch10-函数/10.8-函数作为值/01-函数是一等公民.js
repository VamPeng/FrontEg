/**
 * 第 10 章 函数 — 10.8 函数作为值
 * 示例: 01-函数是一等公民.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-函数是一等公民.js
 */

/** 10.8 函数是一等公民 */
function applyOp(a, b, op) {
  return op(a, b);
}
console.log('=== 高阶函数 ===');
console.log('applyOp +:', applyOp(3, 4, (x, y) => x + y));
console.log('applyOp *:', applyOp(3, 4, (x, y) => x * y));
const ops = { add: (a, b) => a + b, sub: (a, b) => a - b };
console.log('对象存函数:', ops.add(10, 3));
function makeMultiplier(factor) {
  return (n) => n * factor;
}
const triple = makeMultiplier(3);
console.log('工厂返回函数:', triple(5));
[1, 2, 3].map((n) => n * 2).forEach((v) => console.log('  map→', v));
function once(fn) {
  let called = false;
  return (...args) => {
    if (!called) { called = true; return fn(...args); }
  };
}
const init = once(() => console.log('  只执行一次'));
init(); init();
console.log('可赋值、传参、返回、存数据结构');
console.log('回调、事件处理器、策略模式基础');
