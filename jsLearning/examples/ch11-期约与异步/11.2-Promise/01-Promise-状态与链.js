/**
 * 第 11 章 期约与异步模式 — 11.2 Promise
 * 示例: 01-Promise-状态与链.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-Promise-状态与链.js
 */

/** 11.2 Promise 状态与链式调用 */
const pending = new Promise((resolve) => {
  setTimeout(() => resolve('异步成功'), 20);
});
console.log('=== Promise ===');
pending.then((v) => console.log('then:', v));
Promise.resolve(42)
  .then((v) => v * 2)
  .then((v) => console.log('链式 *2:', v));
Promise.reject(new Error('失败'))
  .catch((e) => console.log('catch:', e.message));
console.log('\n静态方法:');
console.log('Promise.all 并行');
Promise.all([Promise.resolve(1), Promise.resolve(2)])
  .then((arr) => console.log('  all:', arr));
console.log('Promise.race 竞速');
Promise.race([
  new Promise((r) => setTimeout(() => r('慢'), 50)),
  Promise.resolve('快'),
]).then((v) => console.log('  race:', v));
console.log('状态: pending → fulfilled / rejected');
console.log('then 返回新 Promise，可链式组合');
console.log('finally 无论成败都执行');
console.log('避免在 executor 中抛错未捕获');
