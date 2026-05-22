/**
 * 第 3 章 语言基础 — 3.7 函数
 * 示例: 01-函数声明参数与返回值.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-函数声明参数与返回值.js
 */

/** 3.7 函数声明、参数与返回值 */
function add(x, y) {
  return x + y;
}
console.log('=== 函数基础 ===');
console.log('add(2,3):', add(2, 3));
function greet(name = '访客', prefix = '您好') {
  return `${prefix}, ${name}!`;
}
console.log('默认参数:', greet());
console.log('传入参数:', greet('小明', '欢迎'));
function restSum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
console.log('剩余参数:', restSum(1, 2, 3, 4));
const square = function (n) { return n * n; };
console.log('函数表达式 square(5):', square(5));
(function msg() {
  console.log('立即执行函数表达式 IIFE 预热');
})();
function outer() {
  function inner() { return '闭包预备'; }
  return inner();
}
console.log('嵌套函数:', outer());
console.log('函数是一等公民，可赋值、传参、返回');
