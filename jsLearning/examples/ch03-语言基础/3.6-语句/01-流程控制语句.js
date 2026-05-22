/**
 * 第 3 章 语言基础 — 3.6 语句
 * 示例: 01-流程控制语句.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-流程控制语句.js
 */

/** 3.6 流程控制语句 */
console.log('=== if / else ===');
const score = 85;
let grade;
if (score >= 90) grade = 'A';
else if (score >= 80) grade = 'B';
else grade = 'C';
console.log('分数', score, '等级', grade);
console.log('\n=== switch ===');
const day = 3;
let label;
switch (day) {
  case 1: label = '周一'; break;
  case 3: label = '周三'; break;
  default: label = '其他';
}
console.log('day', day, '→', label);
console.log('\n=== for / while ===');
let sum = 0;
for (let i = 1; i <= 5; i++) sum += i;
console.log('1..5 求和:', sum);
let j = 0;
while (j < 3) { console.log('while j=', j); j++; }
console.log('\n=== break / continue ===');
for (let k = 0; k < 5; k++) {
  if (k === 2) continue;
  if (k === 4) break;
  console.log('  k =', k);
}
console.log('do-while 至少执行一次');
