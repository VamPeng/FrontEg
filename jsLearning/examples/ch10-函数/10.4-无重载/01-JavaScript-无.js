/**
 * 第 10 章 函数 — 10.4 无重载
 * 示例: 01-JavaScript-无.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-JavaScript-无.js
 */

/** 10.4 JavaScript 无函数重载 */
function createUser(name, age, role) {
  if (arguments.length === 1 && typeof name === 'object') {
    return { ...name, role: name.role ?? 'user' };
  }
  return { name, age, role: role ?? 'user' };
}
console.log('=== 模拟重载 ===');
console.log('对象形式:', createUser({ name: 'A', age: 20 }));
console.log('多参形式:', createUser('B', 25, 'admin'));
function format(input) {
  if (typeof input === 'number') return input.toFixed(2);
  if (typeof input === 'string') return input.trim();
  if (Array.isArray(input)) return input.join(', ');
  return String(input);
}
console.log('format number:', format(3.1415));
console.log('format string:', format('  hi  '));
console.log('format array:', format([1, 2, 3]));
console.log('JS 仅按函数名识别，后定义覆盖前定义');
console.log('用可选参数、默认参数、对象配置模式替代');
console.log('TypeScript 在编译期提供重载类型检查');
console.log('判断 arguments.length 或 typeof 分发逻辑');
