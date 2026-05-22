/**
 * 第 8 章 对象、类与面向对象编程 — 8.4 类
 * 示例: 01-ES6-class-语法.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-ES6-class-语法.js
 */

/** 8.4 ES6 class 语法 */
class Shape {
  constructor(color) { this.color = color; }
  describe() { return `${this.color} 形状`; }
}
class Circle extends Shape {
  #radius;
  constructor(color, radius) {
    super(color);
    this.#radius = radius;
  }
  area() { return Math.PI * this.#radius ** 2; }
  describe() { return super.describe() + ` 半径${this.#radius}`; }
}
console.log('=== class ===');
const c = new Circle('红', 5);
console.log(c.describe());
console.log('面积:', c.area().toFixed(2));
console.log('static 示例:');
class Util { static id = 0; static next() { return ++Util.id; } }
console.log('Util.next():', Util.next(), Util.next());
console.log('私有字段 #radius 外部不可访问');
console.log('extends + super 调用父类构造与方法');
console.log('类声明不会提升（与函数声明不同）');
console.log('本质仍是原型继承的语法糖');
