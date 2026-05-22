/**
 * 第 5 章 基本引用类型 — 5.4 单例内置对象
 * 示例: 01-GlobalMath.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-GlobalMath.js
 */

/** 5.4 Global、Math 等单例内置对象 */
console.log('=== Global ===');
console.log('globalThis === global:', globalThis === global);
console.log('encodeURI:', encodeURI('中文 path'));
console.log('decodeURI:', decodeURIComponent('%E4%B8%AD'));
console.log('parseFloat:', parseFloat('3.14px'));
console.log('isNaN 与 Number.isNaN 区别');
console.log('  isNaN("x"):', isNaN('x'));
console.log('  Number.isNaN(NaN):', Number.isNaN(NaN));
console.log('\n=== Math ===');
console.log('Math.PI:', Math.PI);
console.log('Math.max(1,5,3):', Math.max(1, 5, 3));
console.log('Math.floor(3.7):', Math.floor(3.7));
console.log('Math.random 整数 1-6:', Math.floor(Math.random() * 6) + 1);
function rad(deg) { return deg * Math.PI / 180; }
console.log('45° 弧度:', rad(45).toFixed(4));
console.log('Math.trunc / sign / cbrt 等 ES6+ 方法');
console.log('URI 编码勿用于 encodeURIComponent 已含特殊字符的整体');
