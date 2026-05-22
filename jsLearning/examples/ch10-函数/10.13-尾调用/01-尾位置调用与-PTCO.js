/**
 * 第 10 章 函数 — 10.13 尾调用优化
 * 示例: 01-尾位置调用与-PTCO.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-尾位置调用与-PTCO.js
 */

/** 10.13 尾位置调用与 PTCO */
function sumArray(arr, acc = 0) {
  if (arr.length === 0) return acc;
  const [head, ...tail] = arr;
  return sumArray(tail, acc + head);
}
console.log('=== 尾调用形式 ===');
console.log('sumArray [1..5]:', sumArray([1, 2, 3, 4, 5]));
function factorial(n, acc = 1) {
  if (n <= 1) return acc;
  return factorial(n - 1, acc * n);
}
console.log('尾递归阶乘 6!:', factorial(6));
function notTail(n) {
  if (n <= 0) return 0;
  return 1 + notTail(n - 1);
}
console.log('非尾调用 +1 在返回后:', notTail(3));
console.log('尾调用: 函数最后一步是调用另一函数');
console.log('ES6 规定 PTCO，但多数引擎未实现');
console.log('严格模式下才考虑尾调用优化');
console.log('实用: 深递归改循环或 trampoline');
console.log('相互尾递归 switch 可合并栈帧（理论）');
function trampoline(fn) {
  return (...args) => {
    let result = fn(...args);
    while (typeof result === 'function') result = result();
    return result;
  };
}
console.log('trampoline 模式可模拟尾调优化');
