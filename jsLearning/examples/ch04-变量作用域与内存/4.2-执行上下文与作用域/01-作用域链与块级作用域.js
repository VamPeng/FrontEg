/**
 * 第 4 章 变量、作用域与内存 — 4.2 执行上下文与作用域
 * 示例: 01-作用域链与块级作用域.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-作用域链与块级作用域.js
 */

/** 4.2 作用域链与块级作用域 */
const globalVar = '全局';
function outer() {
  const outerVar = '外层';
  function inner() {
    const innerVar = '内层';
    console.log('可访问:', globalVar, outerVar, innerVar);
  }
  inner();
}
console.log('=== 作用域链 ===');
outer();
console.log('\n=== 块级作用域 ===');
if (true) {
  let block = 'let 块内';
  const also = 'const 块内';
  console.log(block, also);
}
console.log('for 循环 let 绑定独立迭代变量');
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log('  let i=', i), 0);
}
var funcScoped = '函数级';
function scopeTest() {
  console.log('函数内可访问 var:', funcScoped);
}
scopeTest();
console.log('\n词法作用域: 函数定义位置决定能访问哪些变量');
console.log('TDZ: let/const 声明前访问会 ReferenceError');
