/**
 * 第23章 JSON — 语法
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 23.1 JSON 语法 — 值类型与格式限制
 */
const valid = {
  string: 'hello',
  number: 42,
  bool: true,
  null: null,
  arr: [1, 2],
  obj: { a: 1 },
};
console.log('合法 JSON 值类型: string number boolean null array object');
const invalid = {
  fn: function () {},
  undef: undefined,
  date: new Date(),
  nan: NaN,
};
console.log('函数/undefined/Date/NaN 不能直接 JSON.stringify 为标准结构');
console.log('键名必须双引号; 无尾逗号');
console.log('示例对象:', JSON.stringify(valid));
