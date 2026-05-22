/**
 * 第 8 章 对象、类与面向对象编程 — 8.3 继承
 * 示例: 01-原型链与组合继承.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-原型链与组合继承.js
 */

/** 8.3 原型链与组合继承 */
function Animal(name) { this.name = name; }
Animal.prototype.speak = function () { return this.name + ' 叫'; };
function Dog(name, breed) {
  Animal.call(this, name);
  this.breed = breed;
}
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;
Dog.prototype.speak = function () {
  return Animal.prototype.speak.call(this) + ' 汪汪';
};
console.log('=== 组合继承 ===');
const d = new Dog('旺财', '柴犬');
console.log(d.speak());
console.log('breed:', d.breed);
console.log('instanceof Animal:', d instanceof Animal);
console.log('instanceof Dog:', d instanceof Dog);
console.log('\n原型链查找:');
console.log('d.speak → Dog.prototype → Animal.prototype');
console.log('ES6 class extends 语法糖覆盖上述模式');
console.log('避免仅原型继承引用类型共享问题');
console.log('Object.setPrototypeOf 可运行时改链（性能慎用）');
