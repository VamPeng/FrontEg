/**
 * 第 7 章 迭代器与生成器 — 7.3 生成器
 * 示例: 01-生成器函数与-yield.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-生成器函数与-yield.js
 */

/** 7.3 生成器函数与 yield */
function* fibonacci(limit) {
  let a = 0, b = 1;
  while (a < limit) {
    yield a;
    [a, b] = [b, a + b];
  }
}
console.log('=== 斐波那契生成器 ===');
for (const n of fibonacci(100)) console.log(' ', n);
function* gen2() { yield 1; yield 2; return 'done'; }
const g = gen2();
console.log('\nnext 序列:', g.next(), g.next(), g.next());
function* inner() { yield 'a'; yield 'b'; }
function* outer() { yield* inner(); yield 'c'; }
console.log('yield* 委托:', [...outer()]);
const infinite = function* () { let i = 0; while (true) yield i++; };
const inf = infinite();
console.log('惰性无限:', inf.next().value, inf.next().value);
console.log('生成器返回迭代器，暂停/恢复执行');
console.log('可用于异步流程（配合 yield Promise）');
