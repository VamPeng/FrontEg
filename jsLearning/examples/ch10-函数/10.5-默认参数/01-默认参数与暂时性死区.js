/**
 * 第 10 章 函数 — 10.5 默认参数
 * 示例: 01-默认参数与暂时性死区.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-默认参数与暂时性死区.js
 */

/** 10.5 默认参数与暂时性死区 */
function greet(name = '访客', greeting = `你好, ${name}`) {
  return greeting;
}
console.log('=== 默认参数 ===');
console.log(greet());
console.log(greet('小明'));
console.log(greet('小红', '欢迎'));
function rect(w = 10, h = w) {
  return w * h;
}
console.log('默认引用前参 rect():', rect());
console.log('rect(5):', rect(5));
function withFunc(x, formatter = (v) => v.toUpperCase()) {
  return formatter(x);
}
console.log('默认函数:', withFunc('hello'));
function required(name, opts = {}) {
  const { debug = false, timeout = 3000 } = opts;
  return { name, debug, timeout };
}
console.log('解构默认:', required('api'));
console.log('undefined 触发默认，null 不会');
console.log('默认参数作用域为独立作用域（TDZ）');
console.log('默认参数在每次调用时求值');
