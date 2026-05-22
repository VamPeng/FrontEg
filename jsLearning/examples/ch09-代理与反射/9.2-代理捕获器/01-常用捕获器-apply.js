/**
 * 第 9 章 代理与反射 — 9.2 代理捕获器
 * 示例: 01-常用捕获器-apply.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-常用捕获器-apply.js
 */

/** 9.2 常用捕获器 apply/construct/ownKeys */
function sum(a, b) { return a + b; }
const loggedSum = new Proxy(sum, {
  apply(target, thisArg, args) {
    console.log('  apply 参数:', args);
    return target.apply(thisArg, args);
  },
});
console.log('=== apply trap ===');
console.log('结果:', loggedSum(2, 3));
class Person {
  constructor(name) { this.name = name; }
}
const LoggedPerson = new Proxy(Person, {
  construct(target, args) {
    console.log('  construct:', args);
    return new target(...args);
  },
});
const p = new LoggedPerson('Bob');
console.log('实例:', p.name);
const obj = { a: 1, b: 2 };
const hidden = new Proxy(obj, {
  ownKeys(t) { return Object.keys(t).filter((k) => k !== 'b'); },
});
console.log('ownKeys 过滤:', Object.keys(hidden));
console.log('has/deleteProperty 控制 in 与 delete');
console.log('getOwnPropertyDescriptor 可虚拟属性');
console.log('Vue3 响应式基于 Proxy');
