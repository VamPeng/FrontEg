/**
 * 第 3 章 语言基础 — 3.2 关键字与保留字
 * 示例: 01-关键字保留字与合法命名.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-关键字保留字与合法命名.js
 */

/** 3.2 关键字、保留字与合法命名 */
const keywords = ['break', 'case', 'catch', 'class', 'const', 'continue'];
const future = ['enum', 'implements', 'interface', 'package', 'private'];
console.log('=== 关键字示例 ===');
console.log('部分关键字:', keywords.join(', '));
console.log('严格模式保留:', future.slice(0, 3).join(', '));
const validNames = ['userName', '_private', '$element', 'item2'];
validNames.forEach((n) => console.log('  合法:', n));
const invalid = ['2fast', 'class-name', 'let'];
console.log('\n非法标识符（勿用）:', invalid.join(', '));
function demoLetConst() {
  let mutable = 1;
  mutable = 2;
  const FIXED = 10;
  console.log('let 可改:', mutable, 'const 绑定不可改:', FIXED);
  return mutable;
}
demoLetConst();
console.log('\n注意: await/yield 在特定上下文也是关键字');
console.log('命名建议: 驼峰变量、大写常量、动词开头函数名');
