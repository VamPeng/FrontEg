/**
 * 第 10 章 函数 — 10.9 函数内部
 * 示例: 01-callerargum.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-callerargum.js
 */

/** 10.9 caller、arguments、callee（了解）与严格模式 */
function inner() {
  'use strict';
  console.log('  严格模式 inner');
  console.log('  arguments:', [...arguments]);
  return arguments.length;
}
console.log('=== 函数内部 ===');
console.log('inner(1,2,3) length:', inner(1, 2, 3));
function outer() {
  return inner(10, 20);
}
console.log('outer 调用 inner:', outer());
console.log('严格模式禁用 arguments.callee / caller');
console.log('非严格下 arguments 与形参同步（已不推荐依赖）');
function named() {
  console.log('  函数 name 用于调试:', named.name);
}
named();
console.log('new.target 检测是否 new 调用');
function Construct() {
  console.log('  new.target:', new.target?.name ?? '非 new');
}
Construct();
new Construct();
console.log('推荐 rest 替代 arguments');
console.log('函数属性: length、name、prototype');
