/**
 * 第 4 章 变量、作用域与内存 — 4.1 原始值与引用值
 * 示例: 01-值类型按值复制引用类型.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-值类型按值复制引用类型.js
 */

/** 4.1 值类型按值复制，引用类型共享引用 */
let num1 = 5;
let num2 = num1;
num2 = 10;
console.log('=== 原始值 ===');
console.log('num1:', num1, 'num2:', num2, '(互不影响)');
const obj1 = { count: 1 };
const obj2 = obj1;
obj2.count = 99;
console.log('\n=== 引用值 ===');
console.log('obj1.count:', obj1.count, '(obj2 修改同步)');
let obj3 = obj1;
obj3 = { count: 0 };
console.log('obj3 重新赋值后 obj1.count 仍为:', obj1.count);
function mutate(o) { o.x = 1; }
function reassign(o) { o = { x: 2 }; }
const target = {};
mutate(target);
console.log('mutate 改属性:', target);
reassign(target);
console.log('reassign 换引用无效:', target);
console.log('\n结论: 传递的是值的拷贝（原始）或引用（对象）');
