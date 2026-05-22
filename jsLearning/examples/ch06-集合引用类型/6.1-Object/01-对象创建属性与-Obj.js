/**
 * 第 6 章 集合引用类型 — 6.1 Object
 * 示例: 01-对象创建属性与-Obj.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-对象创建属性与-Obj.js
 */

/** 6.1 对象创建、属性与 Object 静态方法 */
const person = { name: 'Alice', age: 30 };
person.city = '北京';
console.log('=== 对象基础 ===');
console.log('person:', JSON.stringify(person));
console.log('键:', Object.keys(person));
console.log('值:', Object.values(person));
Object.defineProperty(person, 'id', {
  value: 1, writable: false, enumerable: true,
});
console.log('defineProperty id:', person.id);
const merged = Object.assign({}, person, { role: 'dev' });
console.log('assign 合并:', merged.role);
const frozen = Object.freeze({ x: 1 });
console.log('freeze 后不可改属性');
console.log('hasOwn:', person.hasOwnProperty('name'));
for (const [k, v] of Object.entries(person)) {
  console.log(`  ${k}: ${v}`);
}
console.log('展开:', { ...person, age: 31 });
