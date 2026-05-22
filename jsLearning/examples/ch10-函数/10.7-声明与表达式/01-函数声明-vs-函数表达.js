/**
 * 第 10 章 函数 — 10.7 声明与表达式
 * 示例: 01-函数声明-vs-函数表达.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-函数声明-vs-函数表达.js
 */

/** 10.7 函数声明 vs 函数表达式 */
console.log('=== 提升 ===');
console.log('声明可提前调用:', hoisted());
function hoisted() { return '函数声明提升'; }
const notHoisted = function () { return '表达式不提升'; };
console.log('表达式调用:', notHoisted());
if (false) {
  function inBlock() {}
}
console.log('块内 function 声明行为因模式而异');
const factorial = function fact(n) {
  return n <= 1 ? 1 : n * fact(n - 1);
};
console.log('命名表达式递归:', factorial(5));
const obj = {
  method: function () { return this; },
  arrow: () => this,
};
console.log('方法简写:', obj.method() === obj);
console.log('条件赋值常用表达式');
console.log('声明整体提升，表达式仅变量名提升');
console.log('严格模式下块级 function 声明为块作用域');
console.log('choose: 顶层用声明，回调用表达式/箭头');
