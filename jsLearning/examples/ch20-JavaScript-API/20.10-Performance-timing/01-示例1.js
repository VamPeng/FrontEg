/**
 * 第20章 JavaScript API — Performance timing
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 20.10 计时 API — performance.now / mark / measure
 */
const t0 = performance.now();
let sum = 0;
for (let i = 0; i < 1e6; i++) sum += i;
const t1 = performance.now();
console.log('循环耗时 ms:', (t1 - t0).toFixed(3), 'sum:', sum);
performance.mark('task-start');
performance.mark('task-end');
performance.measure('task', 'task-start', 'task-end');
const m = performance.getEntriesByName('task')[0];
console.log('measure duration:', m?.duration?.toFixed(3), 'ms');
console.log('Navigation Timing 可分析页面加载各阶段');
