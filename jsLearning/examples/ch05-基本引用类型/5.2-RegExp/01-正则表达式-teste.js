/**
 * 第 5 章 基本引用类型 — 5.2 RegExp
 * 示例: 01-正则表达式-teste.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-正则表达式-teste.js
 */

/** 5.2 正则表达式 test、exec 与捕获组 */
const emailRe = /^[\w.-]+@[\w.-]+\.\w{2,}$/;
const phoneRe = /^1[3-9]\d{9}$/;
console.log('=== RegExp 验证 ===');
console.log('邮箱 test:', emailRe.test('user@example.com'));
console.log('邮箱 fail:', emailRe.test('bad-email'));
console.log('手机 test:', phoneRe.test('13800138000'));
const text = 'Order 2024-001 total 99.50';
const idRe = /Order (\d{4}-\d{3}) total (\d+\.\d{2})/;
const m = idRe.exec(text);
if (m) {
  console.log('\nexec 捕获:');
  console.log('  全文:', m[0]);
  console.log('  订单号:', m[1]);
  console.log('  金额:', m[2]);
}
console.log('\n标志: g 全局 i 忽略大小写 m 多行');
const re = /a/g;
console.log('matchAll 计数:', [...'aba'.matchAll(re)].length);
console.log('replace:', 'hello world'.replace(/world/, 'JS'));
console.log('split:', 'a,b,c'.split(/,/));
