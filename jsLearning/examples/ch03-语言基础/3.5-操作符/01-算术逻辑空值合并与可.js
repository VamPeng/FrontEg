/**
 * 第 3 章 语言基础 — 3.5 操作符
 * 示例: 01-算术逻辑空值合并与可.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-算术逻辑空值合并与可.js
 */

/** 3.5 算术、逻辑、空值合并与可选链 */
const a = 10, b = 3;
console.log('=== 算术 ===');
console.log('a+b=', a + b, 'a/b=', (a / b).toFixed(2), 'a**b=', a ** b);
console.log('\n=== 逻辑与短路 ===');
const name = '';
const display = name || '访客';
const safe = name ?? '默认名';
console.log('|| 空串→', display);
console.log('?? 仅 null/undefined→', safe);
const user = { profile: { city: '上海' } };
console.log('可选链 ?.:', user.profile?.city);
console.log('缺失链 ?.:', user.address?.zip ?? '无邮编');
console.log('\n=== 位与赋值 ===');
console.log('5 & 3 =', 5 & 3, '5 | 3 =', 5 | 3);
let n = 5;
n += 2;
console.log('n += 2 →', n);
console.log('三元:', a > b ? 'a大' : 'b大');
console.log('优先级: ?? 低于 ||，必要时加括号');
