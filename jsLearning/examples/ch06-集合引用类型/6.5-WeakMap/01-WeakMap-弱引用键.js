/**
 * 第 6 章 集合引用类型 — 6.5 WeakMap
 * 示例: 01-WeakMap-弱引用键.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-WeakMap-弱引用键.js
 */

/** 6.5 WeakMap 弱引用键 */
const wm = new WeakMap();
let obj = { id: 1 };
wm.set(obj, { meta: '私有元数据' });
console.log('=== WeakMap ===');
console.log('get:', wm.get(obj));
console.log('has:', wm.has(obj));
obj = null;
console.log('obj=null 后键可被 GC（无 size/forEach）');
console.log('\n典型场景:');
console.log('  1. DOM 节点挂私有数据');
console.log('  2. 对象扩展字段不污染属性');
console.log('  3. 缓存计算结果，对象销毁即释放');
function privateStore() {
  const store = new WeakMap();
  return {
    set(target, data) { store.set(target, data); },
    get(target) { return store.get(target); },
  };
}
const ps = privateStore();
const node = { tag: 'div' };
ps.set(node, { clicks: 0 });
console.log('私有 store:', ps.get(node));
console.log('键必须是对象或 Symbol（部分引擎）');
