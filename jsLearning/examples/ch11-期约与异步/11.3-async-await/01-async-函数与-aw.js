/**
 * 第 11 章 期约与异步模式 — 11.3 async/await
 * 示例: 01-async-函数与-aw.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-async-函数与-aw.js
 */

/** 11.3 async 函数与 await 语法糖 */
function delay(ms, val) {
  return new Promise((r) => setTimeout(() => r(val), ms));
}
async function fetchUser(id) {
  await delay(10, { id, name: 'User' + id });
  return { id, name: 'User' + id };
}
console.log('=== async/await ===');
async function main() {
  console.log('开始 main');
  const u1 = await fetchUser(1);
  console.log('用户1:', u1.name);
  const [a, b] = await Promise.all([fetchUser(2), fetchUser(3)]);
  console.log('并行:', a.name, b.name);
  return 'done';
}
main().then((v) => console.log('main 返回:', v));
async function mayFail() {
  try {
    await Promise.reject(new Error('业务错误'));
  } catch (e) {
    console.log('try/catch:', e.message);
  }
}
mayFail();
console.log('\nasync 函数总是返回 Promise');
console.log('await 暂停 async 函数，不阻塞线程');
console.log('顶层 await 需 ES Module 环境');
console.log('for-await-of 消费异步可迭代对象');
console.log('比裸 Promise 链更接近同步写法');
