/**
 * 第 3 章 语言基础 — 3.1 语法
 * 示例: 01-JavaScript-语.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-JavaScript-语.js
 */

/** 3.1 JavaScript 语法基础 */
'use strict';
const userName = 'Alice';
const $root = { id: 1 };
const sum = 1 + 2;
console.log('=== 语法要素 ===');
console.log('标识符 userName:', userName);
console.log('合法 $ 开头:', $root.id);
console.log('表达式 sum:', sum);
if (true) {
  const blockScoped = '块级变量';
  console.log('块内 const:', blockScoped);
}
function strictDemo() {
  'use strict';
  return this === undefined;
}
console.log('严格模式 this:', strictDemo());
const config = { env: 'dev', debug: true };
const tags = ['js', 'syntax'];
console.log('对象字面量:', JSON.stringify(config));
console.log('数组字面量:', tags.join(', '));
console.log('模板字符串:', `Hello ${userName}`);
const 变量 = 'Unicode 标识符合法';
console.log('中文标识符:', 变量);
console.log('建议: 始终使用严格模式 + 显式分号');
