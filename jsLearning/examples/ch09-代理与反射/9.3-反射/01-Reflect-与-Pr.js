/**
 * 第 9 章 代理与反射 — 9.3 反射
 * 示例: 01-Reflect-与-Pr.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-Reflect-与-Pr.js
 */

/** 9.3 Reflect 与 Proxy 配合 */
const user = { name: 'Carol' };
const proxy = new Proxy(user, {
  get(t, p, r) {
    console.log('Reflect.get', String(p));
    return Reflect.get(t, p, r);
  },
  set(t, p, v, r) {
    if (p === 'age' && typeof v !== 'number') return false;
    return Reflect.set(t, p, v, r);
  },
});
console.log('=== Reflect ===');
console.log('proxy.name:', proxy.name);
console.log('set age 字符串:', Reflect.set(proxy, 'age', 'x'));
console.log('set age 数字:', Reflect.set(proxy, 'age', 28));
console.log('Reflect.has:', Reflect.has(user, 'name'));
console.log('Reflect.deleteProperty');
console.log('Reflect.ownKeys:', Reflect.ownKeys(user));
console.log('Reflect.construct / apply 对应 new 与调用');
console.log('默认行为封装，trap 中复用默认逻辑');
console.log('Reflect 方法返回值多为 boolean/值，便于判断');
console.log('与 Object 部分方法类似但接收 receiver');
