/**
 * 第 10 章 函数 — 10.10 属性与方法
 * 示例: 01-对象方法this-与.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-对象方法this-与.js
 */

/** 10.10 对象方法、this 与 bind/call/apply */
const calculator = {
  value: 0,
  add(n) { this.value += n; return this; },
  sub(n) { this.value -= n; return this; },
  getVal() { return this.value; },
};
console.log('=== 方法链 ===');
console.log('结果:', calculator.add(10).sub(3).getVal());
function introduce(greeting, punct) {
  return `${greeting}, 我是${this.name}${punct}`;
}
const person = { name: 'Alice' };
console.log('call:', introduce.call(person, '你好', '!'));
console.log('apply:', introduce.apply(person, ['Hi', '.']));
const bound = introduce.bind(person, 'Hey');
console.log('bind 预设参数:', bound('?'));
const loose = calculator.add;
console.log('独立调用 this 丢失（严格 undefined）');
console.log('箭头函数方法内勿依赖动态 this');
console.log('DOM 事件 handler 常用 bind 固定 this');
console.log('方法即属性值为函数');
