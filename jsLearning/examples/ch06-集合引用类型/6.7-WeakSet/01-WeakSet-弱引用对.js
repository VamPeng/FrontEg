/**
 * 第 6 章 集合引用类型 — 6.7 WeakSet
 * 示例: 01-WeakSet-弱引用对.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-WeakSet-弱引用对.js
 */

/** 6.7 WeakSet 弱引用对象集 */
const ws = new WeakSet();
let item = { name: 'temp' };
ws.add(item);
console.log('=== WeakSet ===');
console.log('has item:', ws.has(item));
const other = { name: 'other' };
ws.add(other);
console.log('不可遍历、无 size');
item = null;
console.log('item 置 null 后可被回收');
console.log('\n用途:');
console.log('  标记对象已处理（如循环引用检测）');
console.log('  存储临时对象集合');
function markProcessed(obj, registry) {
  registry.add(obj);
  return registry.has(obj);
}
const processed = new WeakSet();
const task = { id: 1 };
console.log('已处理?', markProcessed(task, processed));
console.log('再次检查:', processed.has(task));
console.log('与 Set 区别: 只能存对象、弱引用');
console.log('适合 DOM 节点或临时对象生命周期管理');
