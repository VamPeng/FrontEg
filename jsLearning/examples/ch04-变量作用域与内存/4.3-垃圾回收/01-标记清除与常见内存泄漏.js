/**
 * 第 4 章 变量、作用域与内存 — 4.3 垃圾回收
 * 示例: 01-标记清除与常见内存泄漏.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-标记清除与常见内存泄漏.js
 */

/** 4.3 标记清除与常见内存泄漏 */
console.log('=== 垃圾回收 ===');
console.log('主流: 标记-清除（Mark-Sweep）');
console.log('V8 分代: 新生代 Scavenge，老生代 Mark-Sweep + 压缩');
let cache = { data: new Array(1000).fill(0) };
console.log('cache 长度:', cache.data.length);
cache = null;
console.log('cache = null 后对象可被回收（无其他引用）');
console.log('\n=== 泄漏场景 ===');
const leaks = [
  '未清除的 setInterval / setTimeout',
  '闭包持有大对象引用',
  'DOM 引用未释放（已从文档移除仍被 JS 引用）',
  '全局变量意外累积',
];
leaks.forEach((l, i) => console.log(`  ${i + 1}. ${l}`));
function safeTimer(fn, ms) {
  const id = setTimeout(fn, ms);
  return () => clearTimeout(id);
}
const cancel = safeTimer(() => console.log('不会泄漏的定时器'), 100);
console.log('\n修复: 组件卸载时 clearTimer、WeakMap 存 DOM 元数据');
cancel();
console.log('WeakMap 键必须是对象，键无强引用时可被 GC');
