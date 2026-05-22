/**
 * 第 10 章 函数 — 10.1 箭头函数
 * 示例: 01-箭头函数语法与-this.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-箭头函数语法与-this.js
 */

/** 10.1 箭头函数语法与 this 绑定 */
const add = (a, b) => a + b;
console.log('=== 箭头函数 ===');
console.log('add(1,2):', add(1, 2));
const double = (x) => x * 2;
console.log('double(5):', double(5));
const makeCounter = () => {
  let n = 0;
  return () => ++n;
};
const counter = makeCounter();
console.log('闭包计数:', counter(), counter());
const obj = {
  name: 'obj',
  regular: function () { return this.name; },
  arrow: () => this,
};
console.log('regular this.name:', obj.regular());
console.log('箭头无自己的 this，词法绑定');
console.log('无 arguments，用 rest 代替');
const rest = (...args) => args.length;
console.log('rest 参数个数:', rest(1, 2, 3));
console.log('不能 new 箭头函数，无 prototype');
console.log('适合回调、短表达式、需固定外层 this');
