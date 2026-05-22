/**
 * 第 8 章 对象、类与面向对象编程 — 8.1 理解对象
 * 示例: 01-属性描述符与对象不变性.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-属性描述符与对象不变性.js
 */

/** 8.1 属性描述符与对象不变性 */
const obj = {};
Object.defineProperty(obj, 'readOnly', {
  value: 42,
  writable: false,
  enumerable: true,
  configurable: false,
});
console.log('=== 属性描述符 ===');
console.log('readOnly:', obj.readOnly);
console.log('descriptor:', Object.getOwnPropertyDescriptor(obj, 'readOnly'));
Object.defineProperty(obj, 'computed', {
  get() { return this._v ?? 0; },
  set(v) { this._v = v; },
  enumerable: true,
});
obj.computed = 10;
console.log('accessor computed:', obj.computed);
const sealed = Object.seal({ a: 1 });
console.log('seal: 不可增删属性');
const frozen = Object.freeze({ b: 2 });
console.log('freeze: 不可改属性值');
console.log('preventExtensions 禁止新增');
console.log('hasOwn / in / Object.keys 区别');
console.log('in 查原型链, hasOwnProperty 仅自有');
