/**
 * 第 10 章 函数 — 10.15 IIFE
 * 示例: 01-立即调用的函数表达式.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-立即调用的函数表达式.js
 */

/** 10.15 立即调用的函数表达式 */
(function () {
  const secret = '模块内私有';
  console.log('=== IIFE ===');
  console.log('IIFE 内:', secret);
})();
const result = (function (a, b) {
  return a + b;
})(3, 4);
console.log('带参数 IIFE 结果:', result);
const module = (function () {
  let privateVar = 0;
  return {
    get: () => privateVar,
    set: (v) => { privateVar = v; },
  };
})();
module.set(42);
console.log('模块模式 get:', module.get());
(() => console.log('箭头 IIFE'))();
(function globalInject() {
  globalThis.myLib = { version: '1.0' };
})();
console.log('挂全局:', globalThis.myLib?.version);
console.log('避免污染全局作用域');
console.log('UMD 打包常用 IIFE 包装');
console.log('现代项目优先 ES Module');
console.log('async IIFE: (async () => {})()');
