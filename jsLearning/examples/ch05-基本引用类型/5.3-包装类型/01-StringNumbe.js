/**
 * 第 5 章 基本引用类型 — 5.3 原始值包装类型
 * 示例: 01-StringNumbe.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-StringNumbe.js
 */

/** 5.3 String/Number/Boolean 包装对象 */
const str = 'hello';
console.log('=== 自动装箱 ===');
console.log('str.length:', str.length);
console.log('str.toUpperCase():', str.toUpperCase());
console.log('typeof str:', typeof str);
const wrapped = new String('hi');
console.log('new String typeof:', typeof wrapped);
console.log('值相等 str===wrapped:', str === 'hello');
const num = 3.14159;
console.log('\nNumber 方法:');
console.log('toFixed(2):', num.toFixed(2));
console.log('isNaN(abc):', Number.isNaN(Number('abc')));
console.log('parseInt ff:', parseInt('0xff', 16));
const flag = true;
console.log('\nBoolean:', Boolean(0), Boolean(''));
console.log('!! 转布尔:', !!'text', !!0);
console.log('避免 new String/Number/Boolean — 用字面量');
console.log('null/undefined 无包装方法，访问会报错');
