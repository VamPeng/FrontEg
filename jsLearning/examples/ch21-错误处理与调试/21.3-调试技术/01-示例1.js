/**
 * 第21章 错误处理与调试 — 调试技术
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 21.3 调试技术 — console 技巧与断言
 */
const user = { id: 1, name: 'Alice', roles: ['admin'] };
console.log('普通 log', user);
console.table([{ id: 1, score: 90 }, { id: 2, score: 85 }]);
console.time('work');
let s = 0;
for (let i = 0; i < 1e5; i++) s += i;
console.timeEnd('work');
console.assert(s > 0, 'sum 应大于 0');
function factorial(n) {
  console.log('factorial', n);
  return n <= 1 ? 1 : n * factorial(n - 1);
}
console.log('factorial(5)=', factorial(5));
console.log('DevTools: 断点、Watch、Call Stack、Network');
