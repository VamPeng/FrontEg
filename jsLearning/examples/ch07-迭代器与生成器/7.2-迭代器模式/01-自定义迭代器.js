/**
 * 第 7 章 迭代器与生成器 — 7.2 迭代器模式
 * 示例: 01-自定义迭代器.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-自定义迭代器.js
 */

/** 7.2 自定义迭代器 */
class Range {
  constructor(start, end) {
    this.start = start;
    this.end = end;
  }
  [Symbol.iterator]() {
    let cur = this.start;
    const end = this.end;
    return {
      next() {
        if (cur <= end) return { value: cur++, done: false };
        return { done: true };
      },
    };
  }
}
console.log('=== Range 迭代器 ===');
for (const n of new Range(1, 5)) console.log('  n=', n);
console.log('展开:', [...new Range(3, 6)]);
const manual = new Range(1, 2)[Symbol.iterator]();
console.log('next():', manual.next(), manual.next(), manual.next());
console.log('迭代器协议: { next() → { value, done } }');
console.log('可迭代协议: 有 [Symbol.iterator] 方法');
console.log('解构消费:', (() => {
  const [a, b] = [...new Range(10, 11)];
  return [a, b];
})());
console.log('与生成器相比，手写 next 更灵活但更冗长');
