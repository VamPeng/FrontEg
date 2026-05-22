/**
 * 第 9 章 代理与反射 — 9.1 代理基础
 * 示例: 01-Proxy-基本用法.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-Proxy-基本用法.js
 */

/** 9.1 Proxy 基本用法 */
const target = { name: 'Alice', age: 30 };
const handler = {
  get(obj, prop) {
    console.log('  get', prop);
    return prop in obj ? obj[prop] : '未知';
  },
  set(obj, prop, value) {
    console.log('  set', prop, '=', value);
    obj[prop] = value;
    return true;
  },
};
const proxy = new Proxy(target, handler);
console.log('=== Proxy 基础 ===');
console.log('proxy.name:', proxy.name);
proxy.city = '北京';
console.log('target:', JSON.stringify(target));
console.log('Proxy 可拦截 13 种操作');
console.log('常见 trap: get/set/has/deleteProperty');
console.log('revocable 可撤销代理');
const { proxy: p2, revoke } = Proxy.revocable({ x: 1 }, {});
console.log('revocable x:', p2.x);
revoke();
console.log('撤销后访问会 TypeError');
console.log('不改变目标对象 API，透明插入逻辑');
