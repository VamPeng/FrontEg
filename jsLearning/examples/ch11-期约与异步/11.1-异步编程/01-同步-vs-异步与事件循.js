/**
 * 第 11 章 期约与异步模式 — 11.1 异步编程
 * 示例: 01-同步-vs-异步与事件循.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-同步-vs-异步与事件循.js
 */

/** 11.1 同步 vs 异步与事件循环 */
console.log('=== 异步基础 ===');
console.log('1 开始');
setTimeout(() => console.log('4 宏任务 setTimeout'), 0);
Promise.resolve().then(() => console.log('3 微任务 Promise'));
console.log('2 同步结束');
function asyncStyle(cb) {
  setTimeout(() => cb(null, '完成'), 10);
}
asyncStyle((err, data) => {
  if (!err) console.log('回调结果:', data);
});
console.log('\n事件循环: 同步 → 微任务 → 宏任务');
console.log('历史: 回调 → Promise → async/await');
console.log('回调地狱: 嵌套过深，错误处理困难');
console.log('异步不会阻塞主线程，适合 I/O');
console.log('Node 与浏览器均有任务队列模型');
console.log('requestAnimationFrame 属于渲染相关回调');
console.log('queueMicrotask 显式加入微任务队列');
queueMicrotask(() => console.log('5 queueMicrotask'));
console.log('理解顺序是编写 async 代码的基础');
