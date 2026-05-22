/**
 * 第 8 章 对象、类与面向对象编程 — 8.2 创建对象
 * 示例: 01-工厂构造函数与-Obj.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-工厂构造函数与-Obj.js
 */

/** 8.2 工厂、构造函数与 Object.create */
function createPerson(name, age) {
  return { name, age, greet() { return `我是${this.name}`; } };
}
console.log('=== 工厂模式 ===');
console.log(createPerson('Alice', 30).greet());
function Person(name) {
  this.name = name;
}
Person.prototype.sayHi = function () { return 'Hi ' + this.name; };
const p = new Person('Bob');
console.log('\n构造函数 + 原型:', p.sayHi());
console.log('instanceof:', p instanceof Person);
const proto = { role: 'guest' };
const child = Object.create(proto);
child.name = 'Carol';
console.log('\nObject.create:', child.name, child.role);
console.log('原型链:', Object.getPrototypeOf(p) === Person.prototype);
const mix = Object.assign({}, createPerson('D', 1), { extra: true });
console.log('assign 混合:', mix.name, mix.extra);
console.log('现代推荐: class 语法（见 8.4）');
console.log('new 四步: 对象、原型、绑定 this、返回');
