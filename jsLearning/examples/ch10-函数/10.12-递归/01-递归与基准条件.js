/**
 * 第 10 章 函数 — 10.12 递归
 * 示例: 01-递归与基准条件.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-递归与基准条件.js
 */

/** 10.12 递归与基准条件 */
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
console.log('=== 递归 ===');
console.log('5! =', factorial(5));
function walk(node, depth = 0) {
  console.log('  '.repeat(depth) + node.name);
  (node.children || []).forEach((c) => walk(c, depth + 1));
}
const tree = { name: 'root', children: [
  { name: 'a', children: [{ name: 'a1' }] },
  { name: 'b' },
]};
walk(tree);
function fib(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;
  memo[n] = fib(n - 1, memo) + fib(n - 2, memo);
  return memo[n];
}
console.log('fib(10) 记忆化:', fib(10));
console.log('必须有终止条件，否则栈溢出');
console.log('尾递归优化依赖引擎，不可依赖');
console.log('DFS/BFS 许多场景可用迭代替代');
