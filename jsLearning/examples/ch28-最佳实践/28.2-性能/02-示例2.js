/**
 * 第28章 最佳实践 — 性能
 * 示例: 02-示例2.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 02-示例2.js
 */

/**
const items = Array.from({ length: 5000 }, (_, i) => ({ id: i, v: i % 100 }));
const top = items.filter((x) => x.v > 90).map((x) => x.id);
console.timeEnd('filter-map');
console.log('结果数量:', top.length);
const tips = [
  '减少 DOM 操作批量更新',
  '事件委托',
  '防抖节流 scroll/resize',
  '懒加载与代码分割 dynamic import',
  '避免长时间主线程任务，用 Worker',
];
tips.forEach((t, i) => console.log((i + 1) + '.', t));
