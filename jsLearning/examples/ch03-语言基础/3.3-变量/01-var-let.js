/**
 * 第 3 章 语言基础 — 3.3 变量
 * 示例: 01-var-let.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-var-let.js
 */

/** 3.3 var / let / const 与暂时性死区 */
console.log('=== 变量声明对比 ===');
function varHoist() {
  console.log('var 提升:', typeof hoistedVar);
  var hoistedVar = '已赋值';
  if (true) {
    var leak = 'var 无块级作用域';
  }
  console.log('var 泄漏到函数:', leak);
}
varHoist();
function letDemo() {
  let count = 0;
  for (let i = 0; i < 3; i++) count += i;
  console.log('let 块级循环 sum:', count);
}
letDemo();
const PI = 3.14159;
const user = { name: 'Bob' };
user.name = 'Carol';
console.log('const 对象属性可改:', user.name);
console.log('const 原始值不可重新赋值');
try {
  eval('let x = 1; console.log(x); let x = 2;');
} catch (e) {
  console.log('重复 let 报错:', e.name);
}
console.log('\n最佳实践: 默认 const，需重新赋值时用 let，避免 var');
