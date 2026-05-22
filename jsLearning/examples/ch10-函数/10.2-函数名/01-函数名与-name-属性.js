/**
 * 第 10 章 函数 — 10.2 函数名
 * 示例: 01-函数名与-name-属性.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-函数名与-name-属性.js
 */

/** 10.2 函数名与 name 属性 */
function declared() { return 1; }
const expressed = function () { return 2; };
const arrow = () => 3;
const obj = {
  method() { return 4; },
  ['computed' + 'Name']() { return 5; },
};
console.log('=== function.name ===');
console.log('declared:', declared.name);
console.log('expressed:', expressed.name);
console.log('arrow:', arrow.name);
console.log('method:', obj.method.name);
console.log('computed:', obj.computedName.name);
const named = function myFn() {};
console.log('显式函数名:', named.name);
console.log('name 可用于调试栈与递归');
console.log('getter/setter 也有 name');
console.log('bind 后 name 带 bound 前缀');
const bound = declared.bind(null);
console.log('bound name:', bound.name);
console.log('匿名函数在赋值时可能推断 name');
console.log('严格模式不影响 name 属性');
